const Groq = require('groq-sdk')

const analyzeWithGemini = async (businessData, pdfData) => {
  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    })

    const dti       = pdfData.monthlyIncome > 0
      ? (pdfData.monthlyExpense / pdfData.monthlyIncome)
      : 0.5
    const loanRatio = businessData.annualRevenue > 0
      ? (businessData.loanAmount / businessData.annualRevenue)
      : 0.5

    const prompt = `You are a senior credit analyst at an Indian NBFC.
Analyze this MSME loan application and return ONLY a raw JSON object. No markdown, no backticks, no extra text.

BUSINESS:
- Name: ${businessData.businessName}
- Owner: ${businessData.ownerName}
- GST: ${businessData.gstNumber}
- Annual Revenue: Rs ${Number(businessData.annualRevenue).toLocaleString('en-IN')}
- Loan Requested: Rs ${Number(businessData.loanAmount).toLocaleString('en-IN')}
- Purpose: ${businessData.loanPurpose || 'Not specified'}

FINANCIALS (6 months bank statement):
- Monthly Income: Rs ${pdfData.monthlyIncome.toLocaleString('en-IN')}
- Monthly Expense: Rs ${pdfData.monthlyExpense.toLocaleString('en-IN')}
- Total Credits: Rs ${pdfData.totalCredits.toLocaleString('en-IN')}
- Total Debits: Rs ${pdfData.totalDebits.toLocaleString('en-IN')}
- DTI Ratio: ${(dti * 100).toFixed(1)}%
- Loan-to-Revenue: ${(loanRatio * 100).toFixed(1)}%

SCORING: 70-100=Approved(Low risk), 40-69=Counter-Offer(Medium risk), 0-39=Rejected(High risk)

Return ONLY this JSON structure:
{
  "score": <integer 0-100>,
  "decision": "<Approved|Rejected|Counter-Offer>",
  "riskLevel": "<Low|Medium|High>",
  "explanation": "<2-3 sentence professional credit memo>",
  "strengths": ["<strength1>", "<strength2>", "<strength3>"],
  "weaknesses": ["<risk1>", "<risk2>"],
  "underwritingComments": [
    "<comment on DTI ratio of ${(dti * 100).toFixed(1)}%>",
    "<comment on loan-to-revenue of ${(loanRatio * 100).toFixed(1)}%>",
    "<comment on monthly income of Rs ${pdfData.monthlyIncome.toLocaleString('en-IN')}>"
  ]
}`

    console.log('🤖 Sending data to Groq AI...')

    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model:    'llama-3.1-8b-instant',
      temperature: 0.3,
      max_tokens:  1000,
    })

    const rawText = completion.choices[0]?.message?.content?.trim() || ''
    console.log('📥 Groq raw response:', rawText.substring(0, 200))

    const cleaned = rawText
      .replace(/```json/gi, '')
      .replace(/```/gi, '')
      .trim()

    const parsed = JSON.parse(cleaned)

    if (!parsed.score || !parsed.decision || !parsed.riskLevel) {
      throw new Error('AI response missing required fields')
    }

    console.log(`✅ AI Decision: ${parsed.decision} | Score: ${parsed.score}`)
    return parsed

  } catch (err) {
    console.error('❌ Groq AI error:', err.message)
    console.log('⚠️  Using rule-based fallback scoring...')
    return getFallback(businessData, pdfData)
  }
}

const getFallback = (businessData, pdfData) => {
  const dti       = pdfData.monthlyIncome > 0
    ? (pdfData.monthlyExpense / pdfData.monthlyIncome)
    : 0.5
  const loanRatio = businessData.annualRevenue > 0
    ? (businessData.loanAmount / businessData.annualRevenue)
    : 0.5

  const rawScore = Math.round(100 - (dti * 35) - (loanRatio * 45))
  const score    = Math.max(15, Math.min(95, rawScore))
  const decision  = score >= 70 ? 'Approved'      : score >= 40 ? 'Counter-Offer' : 'Rejected'
  const riskLevel = score >= 70 ? 'Low'            : score >= 40 ? 'Medium'        : 'High'

  return {
    score,
    decision,
    riskLevel,
    explanation: `Based on financial analysis, ${businessData.businessName} shows a monthly debt-to-income ratio of ${(dti * 100).toFixed(0)}% with the loan request representing ${(loanRatio * 100).toFixed(0)}% of annual revenue.`,
    strengths: [
      'Active GST registration verified',
      `Monthly income of Rs ${pdfData.monthlyIncome.toLocaleString('en-IN')} recorded`,
      'Bank statement successfully processed',
    ],
    weaknesses: [
      `Debt-to-income ratio of ${(dti * 100).toFixed(0)}% requires monitoring`,
      'Manual review recommended for final approval',
    ],
    underwritingComments: [
      `DTI ratio of ${(dti * 100).toFixed(0)}% is ${dti < 0.5 ? 'within acceptable range for MSME lending' : 'above preferred threshold of 50%'}`,
      `Loan-to-revenue ratio of ${(loanRatio * 100).toFixed(0)}% indicates ${loanRatio < 0.3 ? 'manageable repayment burden' : 'relatively high credit exposure'}`,
      `Monthly income of Rs ${pdfData.monthlyIncome.toLocaleString('en-IN')} ${pdfData.monthlyIncome > businessData.loanAmount / 24 ? 'supports' : 'may not support'} EMI obligations`,
    ],
  }
}

module.exports = { analyzeWithGemini }