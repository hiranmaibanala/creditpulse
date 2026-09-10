# CreditPulse 💳

### AI-Powered MSME Loan Underwriting Platform

CreditPulse is a full-stack AI-powered loan underwriting platform designed to help MSMEs receive faster and more explainable credit decisions. It analyzes applicant business information and bank statement data, extracts financial signals, and generates an AI-assisted credit score and lending decision.

---

## 🚀 Key Features

* **AI-Powered Credit Assessment** — Uses Groq AI with LLaMA 3.1 8B Instant to analyze financial information.
* **Bank Statement Analysis** — Extracts and analyzes transaction data directly from uploaded PDF bank statements.
* **PDF Validation** — Verifies that the uploaded statement belongs to the applicant and is a valid bank statement before AI analysis.
* **Credit Risk Score** — Generates a credit score from **0–100**.
* **Explainable Decisions** — Provides strengths, weaknesses, risk level, and underwriting comments explaining the decision.
* **Loan Decisions** — Supports `Approved`, `Rejected`, and `Counter-Offer` outcomes.
* **JWT Authentication** — Secure signup/login using JWT-based authentication and bcrypt password hashing.
* **User Dashboard** — Displays credit score, decision, financial summary, and cash-flow visualization.
* **Admin Dashboard** — Allows administrators to view and analyze loan applications.
* **Responsive Fintech UI** — Dark-themed interface designed for a modern financial application.
* **Temporary PDF Handling** — Uploaded bank statements are processed and deleted after analysis.

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │       React UI       │
                    │   Vite + Tailwind    │
                    └──────────┬──────────┘
                               │
                               │ REST API
                               ▼
                    ┌─────────────────────┐
                    │    Express Server    │
                    │      Node.js         │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┼─────────────┐
                 │             │             │
                 ▼             ▼             ▼
          ┌────────────┐ ┌────────────┐ ┌──────────────┐
          │ PDF Parser │ │  Groq AI   │ │    Auth      │
          │ pdfjs-dist │ │  LLaMA 3.1 │ │ JWT/bcryptjs  │
          └────────────┘ └────────────┘ └──────────────┘
                 │             │
                 └─────────────┼─────────────┐
                               ▼             │
                    ┌─────────────────────┐  │
                    │    MongoDB Atlas    │◄─┘
                    │      Mongoose       │
                    └─────────────────────┘
```

---

## 🔄 How It Works

### 1. Submit Application

The applicant provides:

* Business name
* Owner name
* GST number
* Annual revenue
* Requested loan amount
* Loan purpose
* Bank statement PDF

The frontend packages the information and PDF into a multipart form request.

### 2. Authentication

Protected loan APIs require a JWT token.

The authentication middleware:

1. Extracts the Bearer token.
2. Verifies the token.
3. Identifies the authenticated user.
4. Allows the request to continue.

### 3. Bank Statement Validation

Before sending anything to the AI model, CreditPulse validates the uploaded document.

The PDF service:

* Extracts text using `pdfjs-dist`.
* Checks for bank-related keywords.
* Verifies the applicant's owner name.
* Compares the business name against the statement.
* Rejects mismatched or invalid documents.

This prevents an incorrect bank statement from reaching the underwriting stage.

### 4. Financial Data Extraction

After validation, transaction information is extracted from the PDF.

The system estimates:

* Total credits
* Total debits
* Average monthly income
* Average monthly expenses
* Debt-to-income ratio
* Loan-to-revenue ratio
* Repayment capacity

### 5. AI Underwriting

The extracted financial information and applicant details are sent to **Groq AI using LLaMA 3.1 8B Instant**.

The model produces structured output containing:

```text
Credit Score
Decision
Risk Level
Explanation
Financial Strengths
Risk Flags
Underwriting Comments
```

### 6. Store Results

The completed loan application and AI analysis are stored in MongoDB using Mongoose.

### 7. Display Decision

The user dashboard displays:

* Credit score
* Loan decision
* Risk level
* Financial metrics
* Cash-flow visualization
* Strengths
* Weaknesses
* AI-generated underwriting explanation

---

## 🧠 Explainable AI

One of CreditPulse's key features is its **SHAP-style explainability**.

Instead of displaying only a numerical score, the system provides financial reasoning behind the decision.

For example:

```text
Credit Score: 72
Risk Level: Medium
Decision: Approved

Why?

✓ DTI ratio is within an acceptable range.
✓ Loan-to-revenue ratio indicates manageable borrowing.
✓ Repayment capacity supports the requested loan amount.
```

The system specifically generates underwriting comments around important financial signals such as:

* Debt-to-income ratio
* Loan-to-revenue ratio
* Repayment capacity

> Note: CreditPulse currently provides **SHAP-style explanations** through structured AI-generated underwriting comments; it does not implement the mathematical SHAP algorithm itself.

---

## 🛠️ Tech Stack

### Frontend

* React 18
* Vite
* Tailwind CSS
* React Router
* Recharts
* Axios
* React Dropzone
* Lucide React
* React Hot Toast

### Backend

* Node.js
* Express.js
* Multer
* JWT
* bcryptjs
* pdfjs-dist
* Axios

### AI

* Groq API
* LLaMA 3.1 8B Instant

### Database

* MongoDB Atlas
* Mongoose

---

## 📁 Project Structure

```text
CreditPulse/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   │   ├── aiService.js
│   │   └── pdfService.js
│   ├── uploads/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* MongoDB Atlas account
* Groq API key

---

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/creditpulse.git

cd creditpulse
```

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

---

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file if required:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

Never commit your `.env` files or API keys to GitHub.

Example:

```env
# Backend
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
GROQ_API_KEY=your_groq_key

# Frontend
VITE_API_URL=http://localhost:5000
```

The project `.gitignore` excludes environment files, dependencies, build output, and uploaded PDFs.

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| POST   | `/api/auth/signup` | Create a new account  |
| POST   | `/api/auth/login`  | Login and receive JWT |

### Loans

| Method | Endpoint           | Description                     |
| ------ | ------------------ | ------------------------------- |
| POST   | `/api/loans/apply` | Submit a loan application       |
| GET    | `/api/loans/my`    | Get current user's applications |
| GET    | `/api/loans/all`   | Get all applications for admin  |

---

## ☁️ Deployment

CreditPulse can be deployed using:

| Component | Platform      |
| --------- | ------------- |
| Frontend  | Vercel        |
| Backend   | Render        |
| Database  | MongoDB Atlas |

Production architecture:

```text
User
 │
 ▼
Vercel
React Frontend
 │
 │ REST API
 ▼
Render
Node.js + Express Backend
 │
 ├──────────────► Groq AI
 │
 ├──────────────► PDF Parser
 │
 ▼
MongoDB Atlas
```

---

## 🔒 Security Considerations

CreditPulse includes several security-oriented practices:

* JWT authentication for protected routes
* Password hashing using bcryptjs
* Environment variables for secrets
* PDF validation before processing
* Temporary handling of uploaded bank statements
* CORS configuration for frontend/backend communication
* Automatic cleanup of uploaded PDF files

---

## 🎯 Project Goals

CreditPulse aims to demonstrate how modern web technologies and generative AI can be combined to build a faster and more explainable MSME lending workflow.

The project focuses on:

* Automated financial document processing
* AI-assisted underwriting
* Explainable lending decisions
* Faster loan assessment
* Digital financial workflows for MSMEs

---

## 🚧 Future Improvements

Potential production-level improvements include:

* Integration with verified GST data
* Open Banking / Account Aggregator integration
* UPI transaction analysis
* Utility bill verification
* E-commerce seller data
* Fraud and document manipulation detection
* Transaction anomaly detection
* A trained ML credit-risk model using historical repayment data
* Real SHAP-based model explainability
* Credit bureau integration
* Automated EMI and repayment simulations
* Advanced fraud detection and identity verification

---

## 👨‍💻 Author

**Hiranmai**

Built as a full-stack AI/ML project focused on financial technology, automated underwriting, and explainable AI.

