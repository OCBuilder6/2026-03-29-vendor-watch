import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const { vendor } = await request.json();

  if (!vendor || vendor.trim().length === 0) {
    return NextResponse.json({ error: "Vendor name required" }, { status: 400 });
  }

  const prompt = `You are an expert vendor risk analyst. Analyze the software vendor "${vendor}" and provide a comprehensive risk assessment based on publicly known information about this company (funding, security incidents, uptime history, market position, compliance certifications, etc.). If the vendor is not well-known, make reasonable inferences based on typical companies of that type.

Return ONLY a valid JSON object with this exact structure:
{
  "overallScore": <integer 0-100, where 100 is safest>,
  "riskLevel": "<one of: Low | Moderate | High | Critical>",
  "summary": "<2-3 sentence executive summary of the vendor's risk profile>",
  "dimensions": [
    { "name": "Financial Health", "score": <0-100>, "insight": "<one specific sentence about their financial stability, funding, or revenue>" },
    { "name": "Security Posture", "score": <0-100>, "insight": "<one specific sentence about their security track record, certifications, or vulnerabilities>" },
    { "name": "Reliability", "score": <0-100>, "insight": "<one specific sentence about their uptime history and SLA performance>" },
    { "name": "Market Position", "score": <0-100>, "insight": "<one specific sentence about their competitive position and longevity>" },
    { "name": "Compliance", "score": <0-100>, "insight": "<one specific sentence about their regulatory compliance and certifications>" }
  ],
  "riskFlags": ["<specific risk flag 1>", "<specific risk flag 2>", "<specific risk flag 3>"],
  "recommendations": ["<actionable recommendation 1>", "<actionable recommendation 2>"]
}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-3-5-latest",
        max_tokens: 1024,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.content[0].text;
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON in response");
    const result = JSON.parse(jsonMatch[0]);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Assessment error:", error);
    return NextResponse.json({ error: "Assessment failed. Please try again." }, { status: 500 });
  }
}
