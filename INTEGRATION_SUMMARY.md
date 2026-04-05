# Integration Summary

This document summarizes how the Flask backend has been integrated with your React project.

## What Has Been Created

### Backend Structure (`/backend/` folder)

1. **app.py** - Main Flask application with endpoints:
   - `GET /health` - Health check endpoint
   - `POST /highlight-text` - Highlight important sentences and generate MCQs
   - `POST /generate-mcqs` - Generate MCQs from documents

2. **config.py** - Configuration management for different environments (development, production, testing)

3. **utils.py** - Reusable utility functions:
   - `generate_mcqs_with_ollama()` - MCQ generation
   - `extract_text_from_pdf()` - PDF text extraction
   - `extract_text_from_docx()` - DOCX text extraction
   - `extract_important_sentences()` - TF-IDF based sentence extraction
   - `highlight_pdf()` - Add highlights and MCQs to PDF
   - `allowed_file()` - File validation

4. **requirements.txt** - Python dependencies:
   - Flask, Flask-CORS
   - PyMuPDF (PDF handling)
   - python-docx (Word document handling)
   - nltk (Natural Language Processing)
   - scikit-learn (TF-IDF)
   - numpy
   - ollama (AI integration)

5. **.gitignore** - Git ignore rules for Python and Flask

6. **README_SETUP.md** - Detailed backend setup instructions

### Frontend Integration (`/src/services/` folder)

1. **api.js** - Axios-based API service for backend communication
   - `healthCheck()` - Check if backend is running
   - `highlightText(file)` - Send file for highlighting
   - `generateMCQs(file, numQuestions)` - Generate MCQs
   - `downloadFile(filePath, fileName)` - Download generated files
   - Error handling and progress tracking

### Documentation

1. **SETUP_GUIDE.md** - Complete setup instructions for the entire project
2. **README_NEW.md** - Updated main README (replaces README.md when ready)
3. **.env.example** - Environment variables template

### Quick Start Scripts

1. **quickstart.bat** - Windows quick start script (Opens backend and frontend terminals automatically)
2. **quickstart.sh** - macOS/Linux quick start script

## Project Structure Maintained

Your original React project structure is completely preserved:

```
src/
├── components/        # Original components - unchanged
├── App.js            # Original file - unchanged
├── App.css           # Original styles - unchanged
├── index.js          # Original entry point - unchanged
└── services/         # NEW: API communication layer
    └── api.js        # NEW: Backend API client
```

The backend is in a separate `/backend/` folder at the root level, keeping concerns separated while making it easy to manage both parts.

## How to Use

### Quick Start

1. **Windows**: Run `quickstart.bat`
2. **macOS/Linux**: Run `./quickstart.sh` (after `chmod +x quickstart.sh`)
3. **Manual**: Follow instructions in [SETUP_GUIDE.md](SETUP_GUIDE.md)

### Project URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health check: http://localhost:5000/health

### Integration Points

Your React components can now use the API service like this:

```javascript
import { highlightText, generateMCQs } from "../services/api";

// In your component
const handleUpload = async (file) => {
  try {
    const result = await highlightText(file);
    console.log(result.highlighted_text);
    console.log(result.mcq_text);
  } catch (error) {
    console.error(error);
  }
};

const handleGenerateMCQs = async (file, numQuestions) => {
  try {
    const result = await generateMCQs(file, numQuestions);
    console.log(result.mcqs);
  } catch (error) {
    console.error(error);
  }
};
```

## Environment Configuration

### Frontend (.env file)

```
REACT_APP_API_URL=http://localhost:5000
```

If your backend runs on a different port or server, update this URL.

### Backend (Flask configuration)

- Default environment: **development** (debug=True)
- Change via: `FLASK_ENV=production` or `FLASK_ENV=testing`
- Max file size: 16 MB (configurable in `backend/config.py`)
- Upload folder: `backend/uploads/` (auto-created)

## Key Features Implemented

### 1. File Upload & Processing

- Accepts PDF and DOCX files
- Validates file types and size
- Creates uploads folder automatically

### 2. Text Extraction

- Extracts full text from PDF
- Extracts text from Word documents
- Preserves formatting information

### 3. Important Sentence Extraction

- Uses TF-IDF (Term Frequency-Inverse Document Frequency)
- Selects top 25% of sentences by importance score
- Customizable percentile threshold

### 4. MCQ Generation

- Uses Ollama with Mistral model
- Generates 4-option multiple choice questions
- One correct answer clearly marked
- Customizable number of questions

### 5. PDF Highlighting

- Highlights important sentences in PDF
- Adds new page with MCQs
- Saves as 'highlighted_with_mcqs.pdf'

### 6. Error Handling

- Comprehensive error messages
- Input validation
- File type checking
- File size limits
- Graceful error responses

## Dependency Management

### Python Dependencies

All dependencies are listed in `backend/requirements.txt`. Install with:

```bash
cd backend
pip install -r requirements.txt
```

### npm Dependencies

Your existing React dependencies in `package.json` already include:

- axios (for API calls - used in api.js service)
- react-pdf and @react-pdf-viewer (for displaying PDFs)

## API Documentation

### All Endpoints

#### GET /health

- **Purpose**: Check if backend is running
- **Parameters**: None
- **Response**: `{ "status": "ok", "message": "Backend is running" }`

#### POST /highlight-text

- **Purpose**: Highlight important sentences and generate MCQs
- **Content-Type**: multipart/form-data
- **Parameters**:
  - `file`: PDF or DOCX file
- **Response**:
  ```json
  {
    "status": "success",
    "highlighted_text": "...",
    "output_pdf_path": "path/to/file.pdf",
    "mcq_text": "..."
  }
  ```

#### POST /generate-mcqs

- **Purpose**: Generate MCQs from a document
- **Content-Type**: multipart/form-data
- **Parameters**:
  - `file`: PDF or DOCX file
  - `num_questions`: Integer (number of questions)
- **Response**:
  ```json
  {
    "status": "success",
    "mcqs": "..."
  }
  ```

## Testing the Integration

### Test Backend

```bash
# Check health
curl http://localhost:5000/health

# Generate MCQs (replace with actual file)
curl -X POST -F "file=@document.pdf" -F "num_questions=5" http://localhost:5000/generate-mcqs

# Highlight text
curl -X POST -F "file=@document.pdf" http://localhost:5000/highlight-text
```

### Test Frontend → Backend Connection

1. Start both frontend and backend servers
2. Open browser console (F12)
3. Your React components can use:

   ```javascript
   import { healthCheck } from "./services/api";

   const checkBackend = async () => {
     try {
       const health = await healthCheck();
       console.log("Backend is healthy:", health);
     } catch (error) {
       console.error("Backend is down:", error);
     }
   };
   ```

## Requirements Notes

### Ollama Must Be Running

The backend requires Ollama to be running in the background for MCQ generation:

1. Install Ollama: https://ollama.ai
2. Start it (usually runs on http://localhost:11434)
3. Pull the Mistral model: `ollama pull mistral`
4. Keep it running while using the app

### Python Version

- Minimum: Python 3.8
- Recommended: Python 3.9 or higher

### Node Version

- Minimum: Node.js 14
- Recommended: Node.js 16+

## Troubleshooting Guide

### Backend won't start

1. Check Python is installed: `python --version`
2. Check virtual environment is activated
3. Check all dependencies installed: `pip install -r requirements.txt`
4. Check port 5000 is not in use

### API calls failing

1. Verify backend is running: `curl http://localhost:5000/health`
2. Check `.env` file has correct API_URL
3. Verify browser can reach the backend (check CORS errors in console)
4. Check network connectivity

### File upload errors

1. Ensure file is PDF or DOCX
2. Check file size < 16 MB
3. Verify `backend/uploads/` folder exists and is writable
4. Check sufficient disk space

### MCQ generation is slow

1. Large documents take longer to process
2. Ollama performance depends on system resources
3. Consider processing smaller documents

### Ollama not connecting

1. Verify Ollama is installed and running
2. Check Ollama service is active
3. Try: `ollama list` to verify it's working
4. Ensure Mistral model is downloaded: `ollama pull mistral`

## Next Steps

1. **Update React Components** to use the `api.js` service to call backend endpoints
2. **Handle Loading States** in your components while API calls are in progress
3. **Display Results** from MCQ generation and highlighting
4. **Add Error Handling** to show user-friendly error messages
5. **Connect Components** (UploadPage, MCQsPage, HighlightedPage, etc.)

## Files to Update in Your Components

You'll need to update your React component files to import and use the API service:

```javascript
import { highlightText, generateMCQs } from "../services/api";
```

Then use these functions in your component's event handlers for file uploads and form submissions.

## Support & Documentation

- **Backend Docs**: See `backend/README_SETUP.md`
- **Setup Instructions**: See `SETUP_GUIDE.md`
- **Main README**: See `README_NEW.md` (updated version)
- **This Summary**: `INTEGRATION_SUMMARY.md`

## Maintenance

### Regular Tasks

1. Monitor `backend/uploads/` folder - delete old files periodically
2. Update Python dependencies: `pip install --upgrade -r requirements.txt`
3. Keep Ollama updated to latest version
4. Clean npm cache if issues: `npm cache clean --force`

### Security

- Files are stored on disk - consider cloud storage for production
- Implement file cleanup task for uploads folder
- Add authentication if needed for production
- Validate file contents before processing
