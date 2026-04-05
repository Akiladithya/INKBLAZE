# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT (User Browser)                       │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │           React Frontend (Port 3000)                       │  │
│  │                                                             │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │              React Components                       │  │  │
│  │  │  • LandingPage.js                                  │  │  │
│  │  │  • UploadPage.js                                   │  │  │
│  │  │  • HighlightedPage.js                              │  │  │
│  │  │  • MCQsPage.js                                     │  │  │
│  │  │  • HistoryPage.js                                  │  │  │
│  │  └─────────────────────┬──────────────────────────────┘  │  │
│  │                         │                                  │  │
│  │  ┌──────────────────────▼──────────────────────────────┐  │  │
│  │  │      src/services/api.js                             │  │  │
│  │  │  (Axios-based API Client)                            │  │  │
│  │  │  • healthCheck()                                     │  │  │
│  │  │  • highlightText(file)                               │  │  │
│  │  │  • generateMCQs(file, numQuestions)                  │  │  │
│  │  │  • downloadFile(path, fileName)                      │  │  │
│  │  └─────────────────────┬──────────────────────────────┘  │  │
│  └──────────────────────────┼───────────────────────────────┘  │
└─────────────────────────────┼──────────────────────────────────┘
                              │
                              │ HTTP/REST Requests
                              │ (JSON + multipart/form-data)
                              │
┌─────────────────────────────▼──────────────────────────────────┐
│            SERVER (Backend - localhost:5000)                    │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │         Flask Application (backend/app.py)                 │ │
│  │                                                             │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  API Routes & Endpoints                             │ │ │
│  │  │  GET  /health                                       │ │ │
│  │  │  POST /highlight-text                               │ │ │
│  │  │  POST /generate-mcqs                                │ │ │
│  │  └──────────────────┬──────────────────────────────────┘ │ │
│  │                     │                                      │ │
│  │  ┌──────────────────▼──────────────────────────────────┐ │ │
│  │  │  Utility Functions (backend/utils.py)               │ │ │
│  │  │                                                      │ │ │
│  │  │  Text Extraction:                                   │ │ │
│  │  │  • extract_text_from_pdf()                         │ │ │
│  │  │  • extract_text_from_docx()                        │ │ │
│  │  │                                                      │ │ │
│  │  │  Text Processing:                                   │ │ │
│  │  │  • extract_important_sentences()                   │ │ │
│  │  │    (TF-IDF based ranking)                          │ │ │
│  │  │                                                      │ │ │
│  │  │  MCQ Generation:                                    │ │ │
│  │  │  • generate_mcqs_with_ollama()                     │ │ │
│  │  │                                                      │ │ │
│  │  │  PDF Processing:                                    │ │ │
│  │  │  • highlight_pdf()                                 │ │ │
│  │  └──────────────────┬──────────────────────────────────┘ │ │
│  └─────────────────────┼───────────────────────────────────┘ │
└────────────────────────┼────────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┬─────────────────┐
         │               │               │                 │
         ▼               ▼               ▼                 ▼
    ┌─────────┐  ┌──────────┐  ┌────────────────┐   ┌──────────────┐
    │  Files  │  │   NLTK   │  │  scikit-learn  │   │   Ollama     │
    │  System │  │  (punkt)  │  │   (TF-IDF)     │   │  (Mistral)   │
    │         │  │           │  │                │   │              │
    │Uploads/ │  │           │  │                │   │ AI Model for │
    │  Temp   │  │Tokenize   │  │Vector Scoring  │   │   MCQ Gen    │
    └─────────┘  └──────────┘  │                │   │              │
                                └────────────────┘   └──────────────┘
         ▲                              │                   ▲
         │                              │                   │
         └──────────────────────────────┴───────────────────┘
                   External Services
```

## Data Flow

### Document Upload & Highlighting

```
User selects file
      │
      ▼
React Component (UploadPage)
      │
      ├─► Validates file (type, size)
      │
      ▼
API Service (api.js)
      │
      ├─► Creates FormData with file
      │
      ▼
Flask POST /highlight-text
      │
      ├─► Saves file to uploads/
      │
      ├─► Determines file type (PDF/DOCX)
      │
      ├─► Extract text (PyMuPDF or python-docx)
      │
      ├─► Tokenize sentences (NLTK)
      │
      ├─► Calculate TF-IDF scores (scikit-learn)
      │
      ├─► Identify important sentences (top 25%)
      │
      ├─► Generate MCQs for each sentence (Ollama/Mistral)
      │
      ├─► For PDF: Add highlights and MCQ page (PyMuPDF)
      │
      ▼
Return JSON Response
      │
      ├─► highlighted_text (important sentences)
      ├─► mcq_text (generated questions)
      ├─► output_pdf_path (path to highlighted PDF)
      │
      ▼
React Component displays results
      │
      └─► Option to download modified PDF
```

### MCQ Generation Only

```
User selects file + quantity
      │
      ▼
React Component (MCQsPage)
      │
      ▼
API Service (api.js)
      │
      ├─► Creates FormData with file & num_questions
      │
      ▼
Flask POST /generate-mcqs
      │
      ├─► Saves file to uploads/
      │
      ├─► Extract full text
      │
      ├─► Generate MCQs from entire text (Ollama)
      │
      ▼
Return JSON Response
      │
      ├─► mcqs (generated questions)
      │
      ▼
React Component displays MCQs
```

## Request/Response Examples

### Health Check

```
CLIENT REQUEST:
GET http://localhost:5000/health

SERVER RESPONSE:
{
  "status": "ok",
  "message": "Backend is running"
}
```

### Highlight Text

```
CLIENT REQUEST:
POST http://localhost:5000/highlight-text
Content-Type: multipart/form-data

Form Data:
- file: [PDF/DOCX file]

SERVER RESPONSE:
{
  "status": "success",
  "highlighted_text": "=> The machine learning model...\n=> Natural language processing...",
  "mcq_text": "\nGenerated MCQs:\n\nQuestion 1: What is...",
  "output_pdf_path": "uploads/highlighted_with_mcqs.pdf"
}
```

### Generate MCQs

```
CLIENT REQUEST:
POST http://localhost:5000/generate-mcqs
Content-Type: multipart/form-data

Form Data:
- file: [PDF/DOCX file]
- num_questions: 5

SERVER RESPONSE:
{
  "status": "success",
  "mcqs": "1. Question text...\n   a) Option A\n   b) Option B\n..."
}
```

## Port Configuration

```
┌─────────────────────────────────────┐
│  Service         │  Port  │  Status │
├─────────────────────────────────────┤
│  React Frontend  │ 3000   │ Browser │
│  Flask Backend   │ 5000   │ API     │
│  Ollama          │ 11434  │ Local   │
└─────────────────────────────────────┘
```

## External Dependencies

### Python Libraries (Backend)

```
Flask 2.3          - Web framework
Flask-CORS         - CORS support
PyMuPDF (fitz)     - PDF processing
python-docx        - Word document handling
NLTK               - Natural Language Toolkit (tokenization)
scikit-learn       - TF-IDF vectorization
numpy              - Numerical operations
ollama             - AI model client
```

### JavaScript Libraries (Frontend)

```
React 19           - UI framework
axios              - HTTP client
react-router-dom   - Routing
react-pdf          - PDF viewing
@react-pdf-viewer - PDF components
```

### External Services

```
Ollama            - Local AI model server
  └─ Mistral      - LLM for MCQ generation
```

## File Organization

```
Backend Files Flow:
File Upload → backend/uploads/ → Extract Text → Process → Generate Output

Frontend Files Flow:
Form Input → Local Validation → API Call → Display Results → Optional Download
```

## Security Measures

```
Level 1: Frontend Validation
├─ File type check (accept only PDF/DOCX)
└─ File size check (before upload)

Level 2: Backend Validation
├─ File type validation (extension + MIME)
├─ File size enforcement (16 MB limit)
├─ Filename sanitization
└─ Error handling & logging

Level 3: CORS & API
├─ Flask-CORS enabled for frontend
├─ Input validation
└─ Error responses without sensitive data
```

## Performance Characteristics

```
Operation                    Time Range      Factors
─────────────────────────────────────────────────────────────
File Upload                  < 1 sec         File size, network
Text Extraction (PDF)        1-5 sec         Pages, file size
Text Extraction (DOCX)       < 1 sec         File size
TF-IDF Calculation           1-3 sec         Total words, sentences
MCQ Generation (per sent.)   5-30 sec        Sentence length, Ollama
Total Processing Time        10-60+ sec      Document complexity
```

## Database Consideration

Currently: No database (stateless)

- Files stored in `backend/uploads/`
- No persistent storage of questions/answers
- Each request is independent

For production, consider:

- PostgreSQL/MySQL for storing MCQs
- Redis for caching results
- Cloud storage (S3) for files
- User authentication system
