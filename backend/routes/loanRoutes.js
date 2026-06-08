const router  = require('express').Router()
const multer  = require('multer')
const path    = require('path')
const fs      = require('fs')
const protect = require('../middleware/authMiddleware')
const { applyLoan, getMyLoans, getAllLoans } = require('../controllers/loanController')

// Make sure uploads folder exists
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads')

// Multer config — save PDF to uploads/ folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true)
    else cb(new Error('Only PDF files are allowed'), false)
  },
})

router.post('/apply', protect, upload.single('bankStatement'), applyLoan)
router.get('/my',     protect, getMyLoans)
router.get('/all',    protect, getAllLoans)

module.exports = router


// TEMPORARY DEBUG ROUTE — delete after testing
router.post('/debug-pdf', protect, upload.single('bankStatement'), async (req, res) => {
  try {
    const { parseBankStatement } = require('../services/pdfService')
    const result = await parseBankStatement(req.file.path, {
      businessName: 'TEST',
      ownerName: 'TEST',
      gstNumber: 'TEST'
    })
    const fs = require('fs')
    if (req.file?.path) fs.unlink(req.file.path, () => {})
    res.json({
      valid: result.valid,
      error: result.error,
      textSample: result.rawText?.substring(0, 500) || 'NO TEXT EXTRACTED',
      textLength: result.rawText?.length || 0
    })
  } catch (err) {
    res.json({ error: err.message })
  }
})