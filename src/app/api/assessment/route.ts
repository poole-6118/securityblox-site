import { NextRequest, NextResponse } from 'next/server';

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const HUBSPOT_API = 'https://api.hubapi.com/crm/v3/objects/contacts';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, company, overallScore, maturityLevel, topGaps, functionScores } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    if (!HUBSPOT_TOKEN) {
      console.error('HUBSPOT_TOKEN not configured');
      return NextResponse.json({ error: 'CRM not configured' }, { status: 500 });
    }

    // Format assessment summary for notes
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
${gapsText}`;

    // Create contact in HubSpot with standard fields only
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

    let contactId: string;

    if (!response.ok) {
      const error = await response.json();
      console.error('HubSpot error:', error);
      
      // If contact already exists, get their ID
      if (error.category === 'CONFLICT') {
        const existingId = error.message?.match(/ID: (\d+)/)?.[1];
        if (existingId) {
          contactId = existingId;
        } else {
          return NextResponse.json({ success: true, message: 'Contact already exists' });
        }
      } else {
        return NextResponse.json({ error: 'Failed to create contact' }, { status: 500 });
      }
    } else {
      const data = await response.json();
      contactId = data.id;
    }

    // Add a note with assessment details
    if (contactId) {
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
            to: { id: contactId },
            types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }]
          }]
        }),
      }).catch(err => console.error('Note creation error:', err));
    }

    return NextResponse.json({ 
      success: true, 
      contactId,
      message: 'Contact created successfully' 
    });

  } catch (error) {
    console.error('Assessment API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
