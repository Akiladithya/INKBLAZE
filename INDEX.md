# MCQ Application - Complete Integration Guide

## 📋 Project Overview

Your Flask backend has been successfully integrated with your React project while maintaining the original structure. The application allows users to:

- Upload PDF or DOCX documents
- Extract and highlight important sentences using TF-IDF analysis
- Generate multiple-choice questions using AI (Ollama/Mistral)
- Download modified PDFs with highlights and MCQs

## 📁 What Has Been Created

### Backend Files (in `/backend/` folder)

| File               | Purpose                                                  |
| ------------------ | -------------------------------------------------------- |
| `app.py`           | Main Flask application with API endpoints                |
| `config.py`        | Configuration management (dev/prod/test)                 |
| `utils.py`         | Utility functions for text processing and MCQ generation |
| `requirements.txt` | Python dependencies list                                 |
| `README_SETUP.md`  | Backend-specific setup instructions                      |
| `.gitignore`       | Git ignore rules for Python/Flask                        |
| `uploads/`         | Folder for uploaded files (auto-created)                 |

### Frontend Files (in `/src/` folder)

| File              | Purpose                                           |
| ----------------- | ------------------------------------------------- |
| `services/api.js` | Axios-based API service for backend communication |

### Configuration Files (in root folder)

| File                     | Purpose                                        |
| ------------------------ | ---------------------------------------------- |
| `.env.example`           | Environment variables template                 |
| `SETUP_GUIDE.md`         | Complete setup instructions for entire project |
| `INTEGRATION_SUMMARY.md` | Summary of integration and how to use it       |
| `ARCHITECTURE.md`        | System architecture diagrams and data flows    |
| `CHECKLIST.md`           | Pre-launch checklist for verification          |
| `README_NEW.md`          | Updated README with full documentation         |

### Quick Start Scripts

| File             | Purpose                                             |
| ---------------- | --------------------------------------------------- |
| `quickstart.bat` | Windows quick start (one-click to run both servers) |
| `quickstart.sh`  | Unix/Mac quick start script                         |

## 🚀 Quick Start

### Option 1: Windows (Easiest)

```bash
quickstart.bat
```

### Option 2: macOS/Linux

```bash
chmod +x quickstart.sh
./quickstart.sh
```

### Option 3: Manual

```bash
# Terminal 1 - Backend
cd backend
python -m venv venv
# Windows: .\venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python app.py

# Terminal 2 - Frontend
npm install
npm start
```

## 🌐 Access Points

| Service        | URL                          | Purpose                 |
| -------------- | ---------------------------- | ----------------------- |
| Frontend       | http://localhost:3000        | React web application   |
| Backend        | http://localhost:5000        | Flask API server        |
| Backend Health | http://localhost:5000/health | API health check        |
| Ollama         | http://localhost:11434       | AI model server (local) |

## 📚 Documentation Files

Start with these documents in order:

1. **README.md or README_NEW.md** - Project overview and features
2. **SETUP_GUIDE.md** - Step-by-step installation instructions
3. **INTEGRATION_SUMMARY.md** - How everything is integrated
4. **ARCHITECTURE.md** - System design and data flow
5. **backend/README_SETUP.md** - Backend-specific details
6. **CHECKLIST.md** - Verification checklist before launch

## 🔧 API Endpoints

### Health Check

```
GET /health
```

Check if backend is running.

### Highlight Important Sentences

```
POST /highlight-text
Content-Type: multipart/form-data
Form Data: file (PDF/DOCX)
```

Extract important sentences and generate MCQs, highlight in PDF.

### Generate MCQs Only

```
POST /generate-mcqs
Content-Type: multipart/form-data
Form Data: file (PDF/DOCX), num_questions (integer)
```

Generate MCQs from document text.

## 💻 Using in React Components

```javascript
import { highlightText, generateMCQs, healthCheck } from "../services/api";

// Check if backend is running
const checkBackend = async () => {
  try {
    const health = await healthCheck();
    console.log("Backend is healthy");
  } catch (error) {
    console.error("Backend is down");
  }
};

// Highlight text
const handleHighlight = async (file) => {
  try {
    const result = await highlightText(file);
    console.log(result.highlighted_text);
    console.log(result.mcq_text);
  } catch (error) {
    console.error(error.message);
  }
};

// Generate MCQs
const handleGenerateMCQs = async (file, numQuestions) => {
  try {
    const result = await generateMCQs(file, numQuestions);
    console.log(result.mcqs);
  } catch (error) {
    console.error(error.message);
  }
};
```

## ⚙️ Configuration

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000
```

### Backend (backend/config.py)

- **UPLOAD_FOLDER**: Where files are saved (default: `uploads/`)
- **MAX_CONTENT_LENGTH**: File size limit (default: 16 MB)
- **DEBUG**: Debug mode (default: True in development)

### Environment Variables

```bash
FLASK_ENV=development    # development, production, testing
FLASK_DEBUG=1           # Enable debug mode
```

## 📦 Dependencies

### Frontend (npm install)

- React 19
- Axios (HTTP client)
- React Router
- React PDF
- And others in package.json

### Backend (pip install -r requirements.txt)

- Flask 2.3.3 (Web framework)
- Flask-CORS 4.0.0 (CORS support)
- PyMuPDF 1.23.4 (PDF handling)
- python-docx 0.8.11 (Word docs)
- NLTK 3.8.1 (Text tokenization)
- scikit-learn 1.3.1 (TF-IDF)
- numpy 1.24.3 (Math operations)
- ollama (AI model client)

### External Service

- **Ollama** (AI model server)
  - Download: https://ollama.ai
  - Model: Mistral
  - Pull: `ollama pull mistral`

## 🔐 Security Notes

- Files uploaded are stored in `backend/uploads/`
- Maximum file size: 16 MB
- Supported formats: PDF, DOCX only
- CORS enabled for localhost:3000
- No authentication required (add if needed)
- Clean up old files periodically from uploads folder

## 📊 Project Structure

```
pythonproject/
├── src/                              # React Frontend
│   ├── components/                   # React components
│   ├── services/                     # API services
│   │   └── api.js                   # Flask API client
│   ├── App.js
│   └── ...
├── backend/                          # Flask Backend
│   ├── app.py                       # Main Flask app
│   ├── config.py                    # Configuration
│   ├── utils.py                     # Utility functions
│   ├── requirements.txt             # Dependencies
│   ├── .gitignore                   # Python ignore
│   └── uploads/                     # Uploaded files
├── public/                           # Static files
├── package.json                      # React dependencies
├── SETUP_GUIDE.md                   # Setup instructions
├── INTEGRATION_SUMMARY.md           # Integration guide
├── ARCHITECTURE.md                  # Architecture docs
├── CHECKLIST.md                     # Verification list
├── .env.example                     # Env template
├── quickstart.bat                   # Windows quick start
├── quickstart.sh                    # Unix quick start
└── README.md                        # Main README
```

## ⚡ Key Features

### Text Analysis

- **TF-IDF Scoring**: Identifies important sentences
- **Percentile Ranking**: Top 25% of sentences selected
- **Language Tokenization**: NLTK-based sentence splitting

### Document Processing

- **PDF Support**: Extract text, add highlights, insert pages
- **DOCX Support**: Extract text from Word documents
- **File Validation**: Type and size checks

### MCQ Generation

- **AI-Powered**: Uses Ollama/Mistral model
- **Customizable**: Specify number of questions
- **Formatted**: 4 options per question with answer key

### API Features

- **CORS Support**: Frontend-backend communication
- **Error Handling**: Detailed error messages
- **File Upload**: Multipart form data support
- **Health Check**: API status endpoint

## 🔍 Troubleshooting

### Backend Won't Start

1. Python 3.8+ installed?
2. Virtual environment activated?
3. `pip install -r requirements.txt` successful?
4. Port 5000 available?
5. Check error messages in terminal

### API Requests Fail

1. Is backend running? Check `http://localhost:5000/health`
2. Check `.env` has correct `REACT_APP_API_URL`
3. Check browser console for CORS errors
4. Check backend logs for error details

### File Upload Issues

1. File is PDF or DOCX?
2. File size < 16 MB?
3. `backend/uploads/` folder exists?
4. Folder has write permissions?

### MCQ Generation Slow

1. Ollama running? (`ollama list`)
2. Mistral model downloaded? (`ollama pull mistral`)
3. Document size? (Large docs take longer)
4. System resources available?

### Ollama Connection Error

1. Ollama installed? (download from ollama.ai)
2. Ollama service running?
3. `ollama list` works in terminal?
4. Port 11434 available?

## 📖 Next Steps

1. **Review** the documentation files
2. **Check** the pre-launch checklist
3. **Install** all dependencies
4. **Configure** environment variables
5. **Start** the servers (use quickstart)
6. **Test** basic functionality
7. **Update** React components to use API service
8. **Deploy** to production (when ready)

## 🎯 Development Workflow

1. Start both servers (backend + frontend)
2. Make changes to React components or backend
3. Frontend: Changes auto-reload
4. Backend: Restart manually or use Flask reload
5. Test API calls in browser console
6. Use DevTools and backend logs for debugging

## ✅ Verification Steps

1. Run `npm install` - install frontend dependencies
2. Run `cd backend && pip install -r requirements.txt` - install backend dependencies
3. Install Ollama and pull Mistral model
4. Run both servers
5. Check `http://localhost:3000` - see React frontend
6. Check `http://localhost:5000/health` - see API health
7. Try uploading a test PDF/DOCX file
8. Verify highlights and MCQs are generated

## 📝 File Limits

- **Maximum File Size**: 16 MB (configurable)
- **Supported Formats**: PDF, DOCX
- **Upload Timeout**: 300 seconds (5 minutes)
- **Processing Timeout**: Depends on Ollama

## 🌍 Deployment Notes

For production:

1. Set `FLASK_ENV=production`
2. Disable debug mode
3. Use Gunicorn instead of Flask dev server
4. Configure proper logging
5. Add authentication if needed
6. Use cloud storage for files
7. Set up database for storing results
8. Use reverse proxy (Nginx)
9. Enable HTTPS
10. Set up monitoring

## 📞 Support

For more details:

- Backend docs: `backend/README_SETUP.md`
- Setup guide: `SETUP_GUIDE.md`
- Integration: `INTEGRATION_SUMMARY.md`
- Architecture: `ARCHITECTURE.md`
- Checklist: `CHECKLIST.md`

## 🎉 Summary

Your MCQ application is now fully integrated! The Flask backend is ready to serve the React frontend with:

- File upload and processing
- Text analysis and highlighting
- AI-powered MCQ generation
- PDF annotation and export

Simply follow the Quick Start section above to begin development.

---

**Created**: April 2026
**Status**: Ready for Development
**Version**: 1.0
