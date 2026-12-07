import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);
const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const HUBSPOT_API = 'https://api.hubapi.com/crm/v3/objects/contacts';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, company, overallScore, maturityLevel, topGaps, functionScores, responses, userComments } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    // Save to database
    const [assessment] = await sql`
      INSERT INTO assessments (email, company, overall_score, maturity_level, function_scores, top_gaps)
      VALUES (${email}, ${company || null}, ${overallScore || null}, ${maturityLevel || null}, 
              ${JSON.stringify(functionScores) || null}, ${JSON.stringify(topGaps) || null})
      RETURNING id
    `;

    // Save individual responses if provided
    if (responses && Array.isArray(responses) && assessment?.id) {
      for (const r of responses) {
        await sql`
          INSERT INTO responses (assessment_id, topic_id, topic_name, function_name, rating)
          VALUES (${assessment.id}, ${r.topicId}, ${r.topicName}, ${r.functionName}, ${r.rating})
        `;
      }
    }

    // Send to HubSpot
    let hubspotContactId = null;
    if (HUBSPOT_TOKEN) {
      try {
        const gapsText = topGaps?.slice(0, 5).map((g: { name: string; function: string; rating: number }) => 
          `• ${g.name} (${g.function}): Level ${g.rating}`
        ).join('\n') || 'None identified';

        const scoresText = functionScores?.map((f: { name: string; score: number }) => 
          `• ${f.name}: ${f.score.toFixed(1)}/5`
        ).join('\n') || '';

        const assessmentNote = `SECURITY ASSESSMENT COMPLETED
Date: ${new Date().toLocaleDateString()}
Overall Score: ${overallScore?.toFixed(1) || 'N/A'}/5 (${maturityLevel || 'Unknown'})

Function Scores:
${scoresText}

Top Gaps:
${gapsText}${userComments ? `

Additional Context:
${userComments}` : ''}`;

        const response = await fetch(HUBSPOT_API, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${HUBSPOT_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            properties: {
              email,
              company: company || '',
              lifecyclestage: 'lead',
              hs_lead_status: 'NEW',
            },
          }),
        });

        if (response.ok) {
          const data = await response.json();
          hubspotContactId = data.id;

          // Update assessment with HubSpot ID
          await sql`
            UPDATE assessments SET hubspot_contact_id = ${hubspotContactId} WHERE id = ${assessment.id}
          `;

          // Add note to contact
          await fetch('https://api.hubapi.com/crm/v3/objects/notes', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${HUBSPOT_TOKEN}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              properties: {
                hs_note_body: assessmentNote,
                hs_timestamp: new Date().toISOString(),
              },
              associations: [{
                to: { id: hubspotContactId },
                types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }]
              }]
            }),
          }).catch(err => console.error('Note creation error:', err));
        }
      } catch (err) {
        console.error('HubSpot sync error:', err);
      }
    }

    return NextResponse.json({ 
      success: true, 
      assessmentId: assessment?.id,
      hubspotContactId,
      message: 'Assessment saved successfully' 
    });

  } catch (error) {
    console.error('Assessment API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// GET endpoint to retrieve assessments (admin use)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '50');
  
  try {
    const assessments = await sql`
      SELECT * FROM assessments 
      ORDER BY created_at DESC 
      LIMIT ${limit}
    `;
    
    return NextResponse.json({ assessments });
  } catch (error) {
    console.error('Error fetching assessments:', error);
    return NextResponse.json({ error: 'Failed to fetch assessments' }, { status: 500 });
  }
}
// DB connected
