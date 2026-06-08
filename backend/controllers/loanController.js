const Loan                   = require('../models/Loan')
const { parseBankStatement } = require('../services/pdfService')
const { analyzeWithGemini }  = require('../services/aiService')
const fs                     = require('fs')

// ─── SUBMIT LOAN APPLICATION ──────────────
exports.applyLoan = async (req, res) => {
  const filePath = req.file?.path

  try {
    const {
      businessName, ownerName, gstNumber,
      annualRevenue, loanAmount, loanPurpose
    } = req.body

    // Check required fields
    if (!businessName || !ownerName || !gstNumber || !annualRevenue || !loanAmount) {
      if (filePath) fs.unlink(filePath, () => {})
      return res.status(400).json({ message: 'Please fill all required fields' })
    }

    // Check file uploaded
    if (!filePath) {
      return res.status(400).json({ message: 'Please upload your bank statement PDF' })
    }

    // ── STEP 1: Parse and Validate PDF ──────────────────────
    console.log('\n📄 Parsing bank statement PDF...')
    console.log('   Business Name:', businessName)
    console.log('   Owner Name   :', ownerName)

    const pdfResult = await parseBankStatement(filePath, {
      businessName,
      ownerName,
      gstNumber,
    })

    // Always delete uploaded file immediately after reading
    fs.unlink(filePath, (err) => {
      if (err) console.warn('Could not delete temp file:', err.message)
    })

    // ── STRICT VALIDATION CHECK ──────────────────────────────
    if (!pdfResult.valid) {
      console.log('🚫 PDF REJECTED:', pdfResult.error)
      // Return 400 with the exact error message to show on frontend
      return res.status(400).json({
        message: pdfResult.error,
        type:    'PDF_VALIDATION_ERROR'
      })
    }

    console.log('✅ PDF validated successfully!')
    const pdfData = pdfResult

    // ── STEP 2: Run AI Analysis ──────────────────────────────
    console.log('🤖 Running Groq AI analysis...')
    const aiResult = await analyzeWithGemini(
      {
        businessName,
        ownerName,
        gstNumber,
        annualRevenue: Number(annualRevenue),
        loanAmount:    Number(loanAmount),
        loanPurpose,
      },
      pdfData
    )
    console.log('✅ AI analysis complete. Score:', aiResult.score, '| Decision:', aiResult.decision)

    // ── STEP 3: Save to MongoDB ──────────────────────────────
    const loan = await Loan.create({
      userId:               req.user.id,
      businessName,
      ownerName,
      gstNumber,
      annualRevenue:        Number(annualRevenue),
      loanAmount:           Number(loanAmount),
      loanPurpose,
      pdfData,
      score:                aiResult.score,
      decision:             aiResult.decision,
      riskLevel:            aiResult.riskLevel,
      explanation:          aiResult.explanation,
      strengths:            aiResult.strengths            || [],
      weaknesses:           aiResult.weaknesses           || [],
      underwritingComments: aiResult.underwritingComments || [],
    })

    console.log('✅ Loan saved to MongoDB, ID:', loan._id)
    res.status(201).json({ message: 'Application submitted successfully', loan })

  } catch (err) {
    // Clean up file if something crashed midway
    if (filePath) fs.unlink(filePath, () => {})
    console.error('❌ Loan application error:', err.message)
    res.status(500).json({ message: 'Failed to process application: ' + err.message })
  }
}

// ─── GET MY LOANS ─────────────────────────
exports.getMyLoans = async (req, res) => {
  try {
    const loans = await Loan
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 })
    res.json(loans)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// ─── GET ALL LOANS (admin only) ───────────
exports.getAllLoans = async (req, res) => {
  try {
    const loans = await Loan
      .find()
      .sort({ createdAt: -1 })
      .populate('userId', 'name email businessName')
    res.json(loans)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}