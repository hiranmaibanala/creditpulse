import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import Navbar from '../components/Navbar'
import api from '../utils/api'
import toast from 'react-hot-toast'
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react'

export default function LoanForm() {
  const [step,     setStep]     = useState(1)
  const [file,     setFile]     = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [pdfError, setPdfError] = useState(null)
  const [form,     setForm]     = useState({
    businessName: '', ownerName: '', gstNumber: '',
    annualRevenue: '', loanAmount: '', loanPurpose: ''
  })
  const navigate = useNavigate()

  const onDrop = useCallback(accepted => {
    if (accepted[0]?.type === 'application/pdf') {
      setFile(accepted[0])
      setPdfError(null)
      toast.success('Bank statement uploaded!')
    } else {
      toast.error('Please upload a PDF file only')
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1
  })

  const handleSubmit = async () => {
    if (!file) return toast.error('Please upload your bank statement PDF')

    setLoading(true)
    setPdfError(null)

    try {
      const fd = new FormData()
      Object.keys(form).forEach(k => fd.append(k, form[k]))
      fd.append('bankStatement', file)

      await api.post('/loans/apply', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      toast.success('Application submitted! Analysing now...')
      navigate('/dashboard')

    } catch (err) {
      const errorMsg  = err.response?.data?.message  || 'Submission failed. Please try again.'
      const errorType = err.response?.data?.type     || ''
      const isPdfError = errorType === 'PDF_VALIDATION_ERROR'

      // Show toast
      toast.error(
        isPdfError ? 'Bank statement rejected — see details below' : errorMsg,
        {
          duration: 5000,
          style: {
            background: '#111118',
            color: '#FF6B35',
            border: '1px solid rgba(255,107,53,0.3)',
            fontSize: '13px',
          }
        }
      )

      if (isPdfError) {
        // Show inline error box + reset file
        setPdfError(errorMsg)
        setFile(null)
      }

      console.error('Submission error:', errorMsg)

    } finally {
      setLoading(false)
    }
  }

  const step1Fields = [
    { key: 'businessName', label: 'BUSINESS NAME', placeholder: 'ABC Traders Pvt Ltd' },
    { key: 'ownerName',    label: 'OWNER NAME',    placeholder: 'Rajesh Kumar' },
    { key: 'gstNumber',    label: 'GST NUMBER',    placeholder: '27AAPFU0939F1ZV' },
  ]
  const step2Fields = [
    { key: 'annualRevenue', label: 'ANNUAL REVENUE (₹)',        placeholder: '5000000' },
    { key: 'loanAmount',    label: 'LOAN AMOUNT REQUESTED (₹)', placeholder: '1000000' },
    { key: 'loanPurpose',   label: 'PURPOSE OF LOAN',           placeholder: 'Working capital / Equipment' },
  ]

  const StepDot = ({ n }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: step >= n ? '#00FFB2' : '#1E1E2E',
        color: step >= n ? '#0A0A0F' : '#64748B',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 700, transition: 'all 0.3s'
      }}>
        {step > n ? <CheckCircle size={16} /> : n}
      </div>
      {n < 3 && (
        <div style={{
          width: 48, height: 2,
          background: step > n ? '#00FFB2' : '#1E1E2E',
          transition: 'all 0.3s'
        }} />
      )}
    </div>
  )

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }}>
      <Navbar />

      {/* ── AI Loading Overlay ── */}
      {loading && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(10,10,15,0.95)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 32,
        }}>
          {/* Double spinning rings */}
          <div style={{ position: 'relative', width: 90, height: 90 }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              border: '3px solid transparent',
              borderTopColor: '#00FFB2',
              animation: 'spin 1s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: 10, borderRadius: '50%',
              border: '3px solid transparent',
              borderTopColor: '#7B2FFF',
              animation: 'spin 1.5s linear infinite reverse',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: '#00FFB2', boxShadow: '0 0 12px #00FFB2',
              }} />
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <p style={{
              fontFamily: 'Syne', fontWeight: 800, fontSize: 22,
              marginBottom: 10, color: '#E2E8F0',
            }}>
              Analysing Your Application
            </p>
            <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.6 }}>
              AI is reviewing your bank statement and financials...<br />
              This takes about 10–15 seconds.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['📄 Parsing PDF', '🤖 AI Analysis', '📊 Generating Score'].map((label, i) => (
              <div key={i} style={{
                background: '#111118', border: '1px solid #1E1E2E',
                borderRadius: 999, padding: '6px 16px',
                fontSize: 12, color: '#64748B', fontFamily: 'Space Mono',
              }}>
                {label}
              </div>
            ))}
          </div>

          <div style={{
            width: 280, height: 3,
            background: '#1E1E2E', borderRadius: 999, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00FFB2, #7B2FFF)',
              borderRadius: 999,
              animation: 'progressBar 12s linear forwards',
            }} />
          </div>

          <style>{`
            @keyframes progressBar {
              from { width: 0%; }
              to   { width: 95%; }
            }
          `}</style>
        </div>
      )}

      {/* ── Main Content ── */}
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 32, marginBottom: 8 }}>
            Loan Application
          </h1>
          <p style={{ color: '#64748B' }}>Complete the form to get your AI decision</p>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
          {[1, 2, 3].map(n => <StepDot key={n} n={n} />)}
          <span style={{ color: '#64748B', fontSize: 13, marginLeft: 12 }}>
            {step === 1 ? 'Business Info' : step === 2 ? 'Financial Details' : 'Upload PDF'}
          </span>
        </div>

        <div className="card">

          {/* ── Step 1 — Business Info ── */}
          {step === 1 && (
            <div className="animate-fade-up">
              <h2 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 24, fontSize: 20 }}>
                Business Information
              </h2>
              {step1Fields.map(f => (
                <div key={f.key} style={{ marginBottom: 18 }}>
                  <label style={{
                    display: 'block', color: '#64748B', fontSize: 12,
                    fontFamily: 'Space Mono', letterSpacing: 1, marginBottom: 6
                  }}>
                    {f.label}
                  </label>
                  <input
                    className="input-field"
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  />
                </div>
              ))}

              {/* Warning box */}
              <div style={{
                background: 'rgba(255,184,0,0.05)',
                border: '1px solid rgba(255,184,0,0.2)',
                borderRadius: 10, padding: '12px 16px', marginBottom: 20,
                display: 'flex', alignItems: 'flex-start', gap: 10,
              }}>
                <span style={{ fontSize: 15, flexShrink: 0 }}>⚠️</span>
                <p style={{ color: '#94A3B8', fontSize: 12, lineHeight: 1.6, margin: 0 }}>
                  The <strong style={{ color: '#FFB800' }}>Business Name</strong> and{' '}
                  <strong style={{ color: '#FFB800' }}>Owner Name</strong> you enter
                  must exactly match what appears in your bank statement.
                  Mismatched documents will be rejected.
                </p>
              </div>

              <button
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={() => {
                  if (!form.businessName || !form.ownerName || !form.gstNumber)
                    return toast.error('Please fill all fields')
                  setStep(2)
                }}
              >
                Continue →
              </button>
            </div>
          )}

          {/* ── Step 2 — Financial Details ── */}
          {step === 2 && (
            <div className="animate-fade-up">
              <h2 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 24, fontSize: 20 }}>
                Financial Details
              </h2>
              {step2Fields.map(f => (
                <div key={f.key} style={{ marginBottom: 18 }}>
                  <label style={{
                    display: 'block', color: '#64748B', fontSize: 12,
                    fontFamily: 'Space Mono', letterSpacing: 1, marginBottom: 6
                  }}>
                    {f.label}
                  </label>
                  <input
                    className="input-field"
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  />
                </div>
              ))}
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button className="btn-ghost" style={{ flex: 1 }} onClick={() => setStep(1)}>
                  ← Back
                </button>
                <button
                  className="btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => {
                    if (!form.annualRevenue || !form.loanAmount)
                      return toast.error('Please fill all fields')
                    setStep(3)
                  }}
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3 — Upload PDF ── */}
          {step === 3 && (
            <div className="animate-fade-up">
              <h2 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 24, fontSize: 20 }}>
                Upload Bank Statement
              </h2>

              {/* PDF Error Box — shown when validation fails */}
              {pdfError && (
                <div style={{
                  background: 'rgba(255,107,53,0.08)',
                  border: '1px solid rgba(255,107,53,0.4)',
                  borderRadius: 12, padding: '16px 18px',
                  marginBottom: 20,
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  animation: 'fadeUp 0.3s ease-out',
                }}>
                  <AlertCircle
                    size={20}
                    color="#FF6B35"
                    style={{ flexShrink: 0, marginTop: 1 }}
                  />
                  <div>
                    <p style={{
                      color: '#FF6B35', fontWeight: 700,
                      fontSize: 13, marginBottom: 6,
                      fontFamily: 'Space Mono',
                    }}>
                      BANK STATEMENT REJECTED
                    </p>
                    <p style={{ color: '#94A3B8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                      {pdfError}
                    </p>
                    <p style={{ color: '#64748B', fontSize: 12, marginTop: 8, margin: '8px 0 0' }}>
                      Please upload the correct bank statement that matches:
                      <br />
                      <strong style={{ color: '#E2E8F0' }}>{form.ownerName}</strong>
                      {' / '}
                      <strong style={{ color: '#E2E8F0' }}>{form.businessName}</strong>
                    </p>
                  </div>
                </div>
              )}

              {/* Dropzone */}
              <div {...getRootProps()} style={{
                border: `2px dashed ${
                  pdfError    ? '#FF6B35' :
                  isDragActive? '#00FFB2' :
                  file        ? '#00FFB2' : '#1E1E2E'
                }`,
                borderRadius: 12,
                padding: '48px 24px',
                textAlign: 'center',
                background: pdfError
                  ? 'rgba(255,107,53,0.03)'
                  : isDragActive
                    ? 'rgba(0,255,178,0.04)'
                    : '#0A0A0F',
                cursor: 'pointer',
                marginBottom: 20,
                transition: 'all 0.2s',
              }}>
                <input {...getInputProps()} />
                {file ? (
                  <>
                    <FileText
                      size={40}
                      color="#00FFB2"
                      style={{ margin: '0 auto 12px', display: 'block' }}
                    />
                    <p style={{ color: '#00FFB2', fontWeight: 600, marginBottom: 4 }}>
                      {file.name}
                    </p>
                    <p style={{ color: '#64748B', fontSize: 13 }}>
                      {(file.size / 1024 / 1024).toFixed(2)} MB — click to change
                    </p>
                  </>
                ) : (
                  <>
                    <Upload
                      size={40}
                      color={pdfError ? '#FF6B35' : '#64748B'}
                      style={{ margin: '0 auto 12px', display: 'block' }}
                    />
                    <p style={{
                      fontWeight: 600, marginBottom: 4,
                      color: pdfError ? '#FF6B35' : '#E2E8F0'
                    }}>
                      {pdfError
                        ? 'Upload the correct bank statement'
                        : isDragActive
                          ? 'Drop your PDF here'
                          : 'Drag & drop your bank statement'
                      }
                    </p>
                    <p style={{ color: '#64748B', fontSize: 13 }}>
                      PDF only · max 10MB
                    </p>
                  </>
                )}
              </div>

              {/* Privacy info box */}
              <div style={{
                background: 'rgba(0,255,178,0.04)',
                border: '1px solid rgba(0,255,178,0.15)',
                borderRadius: 10, padding: '12px 16px', marginBottom: 24,
                display: 'flex', alignItems: 'flex-start', gap: 10,
              }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>🔒</span>
                <p style={{ color: '#64748B', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                  Your PDF is parsed and deleted immediately after analysis.
                  We verify that the statement belongs to{' '}
                  <strong style={{ color: '#94A3B8' }}>{form.ownerName}</strong>
                  {' / '}
                  <strong style={{ color: '#94A3B8' }}>{form.businessName}</strong>
                  {' '}before processing.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  className="btn-ghost"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setStep(2)
                    setPdfError(null)
                    setFile(null)
                  }}
                >
                  ← Back
                </button>
                <button
                  className="btn-primary"
                  style={{ flex: 1 }}
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading
                    ? <><div className="spinner" style={{ marginRight: 8 }} />Analysing...</>
                    : 'Submit & Get Decision →'
                  }
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}