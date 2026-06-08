const mongoose = require('mongoose')

const LoanSchema = new mongoose.Schema(
  {
    userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    businessName: { type: String, required: true },
    ownerName:    { type: String, required: true },
    gstNumber:    { type: String, required: true },
    annualRevenue:{ type: Number, required: true },
    loanAmount:   { type: Number, required: true },
    loanPurpose:  { type: String },

    // Data extracted from the PDF
    pdfData: {
      totalCredits:   { type: Number, default: 0 },
      totalDebits:    { type: Number, default: 0 },
      monthlyIncome:  { type: Number, default: 0 },
      monthlyExpense: { type: Number, default: 0 },
      rawText:        { type: String },
    },

    // AI result fields
    score:                { type: Number },
    decision:             { type: String, enum: ['Approved', 'Rejected', 'Counter-Offer', 'Pending'], default: 'Pending' },
    riskLevel:            { type: String, enum: ['Low', 'Medium', 'High'] },
    explanation:          { type: String },
    strengths:            [{ type: String }],
    weaknesses:           [{ type: String }],
    underwritingComments: [{ type: String }],
  },
  { timestamps: true }
)

module.exports = mongoose.model('Loan', LoanSchema)