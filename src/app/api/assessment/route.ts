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

    // Format gaps for HubSpot
    const gapsText = topGaps?.slice(0, 5).map((g: { name: string; function: string; rating: number }) => 
      `${g.name} (${g.function}): Level ${g.rating}`
    ).join('; ') || 'None identified';

    // Format function scores
    const scoresText = functionScores?.map((f: { name: string; score: number }) => 
      `${f.name}: ${f.score.toFixed(1)}`
    ).join('; ') || '';

    // Create contact in HubSpot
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
          leadsource: 'Security Assessment',
          // Custom properties (you may need to create these in HubSpot)
          assessment_score: overallScore?.toFixed(1) || '',
          assessment_maturity: maturityLevel || '',
          assessment_gaps: gapsText,
          assessment_function_scores: scoresText,
          assessment_date: new Date().toISOString().split('T')[0],
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('HubSpot error:', error);
      
      // If contact already exists, try to update instead
      if (error.category === 'CONFLICT') {
        return NextResponse.json({ success: true, message: 'Contact already exists' });
      }
      
      return NextResponse.json({ error: 'Failed to create contact' }, { status: 500 });
    }

    const data = await response.json();
    return NextResponse.json({ 
      success: true, 
      contactId: data.id,
      message: 'Contact created successfully' 
    });

  } catch (error) {
    console.error('Assessment API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
// Trigger rebuild for env vars

