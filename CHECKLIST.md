# Pre-Launch Checklist

Use this checklist to ensure the MCQ application is properly set up and ready to run.

## ✅ Prerequisites

### System Requirements

- [ ] Node.js 14+ installed (`node --version`)
- [ ] npm 6+ installed (`npm --version`)
- [ ] Python 3.8+ installed (`python --version`)
- [ ] pip installed (`pip --version`)
- [ ] Ollama installed (download from https://ollama.ai)
- [ ] Git installed (optional, but recommended)

### Available Ports

- [ ] Port 3000 is available (React frontend)
- [ ] Port 5000 is available (Flask backend)
- [ ] Port 11434 is available (Ollama)

## ✅ Frontend Setup

### Project Files

- [ ] `package.json` exists in project root
- [ ] `src/` folder exists with React components
- [ ] `public/` folder exists with static files

### Dependencies

- [ ] Run `npm install` completed successfully
- [ ] `node_modules/` folder created
- [ ] All npm dependencies installed without errors

### Configuration

- [ ] `.env` file created (copy from `.env.example`)
- [ ] `REACT_APP_API_URL=http://localhost:5000` set in `.env`
- [ ] `.env` is in `.gitignore`

### API Service

- [ ] `src/services/api.js` exists
- [ ] API service has all required functions
- [ ] Axios is available (in package.json)

### Components Ready (when ready)

- [ ] React components updated to use API service
- [ ] Components handle loading states
- [ ] Components handle error states
- [ ] Components display results properly

## ✅ Backend Setup

### Project Structure

- [ ] `backend/` folder created at project root
- [ ] `backend/app.py` exists
- [ ] `backend/utils.py` exists
- [ ] `backend/config.py` exists
- [ ] `backend/requirements.txt` exists

### Python Environment

- [ ] Python virtual environment created (`backend/venv/`)
- [ ] Virtual environment activated
- [ ] Virtual environment is in `.gitignore`

### Dependencies

- [ ] `pip install -r requirements.txt` completed successfully
- [ ] All Python packages installed without errors
- [ ] Flask, Flask-CORS installed
- [ ] PyMuPDF (fitz) installed
- [ ] python-docx installed
- [ ] NLTK installed
- [ ] scikit-learn installed
- [ ] numpy installed
- [ ] ollama client installed

### Ollama & AI Model

- [ ] Ollama application installed on system
- [ ] Ollama service running (`ollama list` works)
- [ ] Mistral model downloaded (`ollama pull mistral`)
- [ ] Mistral model shows in `ollama list`

### Backend Configuration

- [ ] `backend/uploads/` folder created (auto-creates on first run, but can pre-create)
- [ ] `backend/uploads/` folder has write permissions
- [ ] `.env` file setup (if using environment variables)

## ✅ Integration Testing

### Verify Connectivity

#### Frontend to Backend

- [ ] Frontend can reach backend API
- [ ] No CORS errors in browser console
- [ ] `http://localhost:5000/health` returns `{"status": "ok", ...}`

#### Backend to Ollama

- [ ] Backend can connect to Ollama
- [ ] Ollama service is responding
- [ ] Mistral model is available

#### External Services

- [ ] Internet connection available (if using external services)
- [ ] Firewall not blocking localhost connections

### API Endpoints

- [ ] `GET /health` returns 200 with JSON response
- [ ] `POST /highlight-text` accepts file uploads
- [ ] `POST /generate-mcqs` accepts file + num_questions
- [ ] All endpoints return proper error messages on failure

### File Upload

- [ ] PDF files can be uploaded
- [ ] DOCX files can be uploaded
- [ ] Large files (>16MB) are rejected
- [ ] Invalid file types are rejected
- [ ] Files are saved to `uploads/` folder

### Text Processing

- [ ] PDF text extraction works
- [ ] DOCX text extraction works
- [ ] Sentence tokenization works
- [ ] TF-IDF scoring works
- [ ] Important sentences are identified

### MCQ Generation

- [ ] Ollama connection works
- [ ] Mistral model generates text
- [ ] MCQs are generated successfully
- [ ] MCQ format is correct

## ✅ Quick Start Verification

### Windows (quickstart.bat)

- [ ] `quickstart.bat` exists
- [ ] Batch file is executable
- [ ] Running opens two terminal windows
- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 3000

### Unix/Linux/Mac (quickstart.sh)

- [ ] `quickstart.sh` exists
- [ ] Script is executable (`chmod +x quickstart.sh`)
- [ ] Running opens two terminals
- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 3000

## ✅ Documentation

### Documentation Files

- [ ] `README.md` is updated (or `README_NEW.md`)
- [ ] `SETUP_GUIDE.md` exists
- [ ] `backend/README_SETUP.md` exists
- [ ] `INTEGRATION_SUMMARY.md` exists
- [ ] `ARCHITECTURE.md` exists
- [ ] `.env.example` exists

### Documentation Quality

- [ ] All setup instructions are clear
- [ ] All API endpoints documented
- [ ] Troubleshooting section helpful
- [ ] Examples provided for common tasks

## ✅ Code Quality

### Backend Code

- [ ] Code is properly formatted
- [ ] Proper error handling in place
- [ ] CORS headers configured
- [ ] No hardcoded sensitive information
- [ ] Logging/debugging setup

### Frontend Service

- [ ] API service properly handles errors
- [ ] API service has timeout configured
- [ ] API service validates inputs
- [ ] API service has progress tracking

## ✅ File Permissions

### Folders Writable

- [ ] `backend/uploads/` folder is writable
- [ ] Temporary processing folders are writable

### Scripts Executable

- [ ] `quickstart.sh` is executable (on Unix)
- [ ] Backend `app.py` is executable

## ✅ Git Setup (if using version control)

### Ignore Files

- [ ] `.gitignore` includes `node_modules/`
- [ ] `.gitignore` includes `backend/venv/`
- [ ] `.gitignore` includes `backend/uploads/`
- [ ] `.gitignore` includes `.env` files
- [ ] `.gitignore` includes `__pycache__/`
- [ ] `.gitignore` includes Python cache files

### Repository Status

- [ ] Project initialized as git repo (if needed)
- [ ] `.git/` folder exists
- [ ] No large files committed
- [ ] Dependencies not in git (node_modules/, venv/)

## ✅ Performance Checks

### Resource Usage

- [ ] Backend runs with acceptable memory usage
- [ ] Frontend runs with acceptable memory usage
- [ ] Processing doesn't freeze the UI
- [ ] Ollama doesn't consume excessive resources

### Response Times

- [ ] File upload is quick
- [ ] Small documents process in <30 seconds
- [ ] API responses are timely
- [ ] No timeout errors on normal documents

## ✅ Security Checks

### Input Validation

- [ ] File type validation works
- [ ] File size limits enforced
- [ ] Invalid input rejected gracefully
- [ ] No path traversal vulnerabilities

### Data Protection

- [ ] Temporary files are cleaned up
- [ ] No sensitive data in error messages
- [ ] No hardcoded credentials
- [ ] `.env` file is not in git

## ✅ Deployment Readiness (Optional)

### Production Configuration

- [ ] Production environment variables set
- [ ] Debug mode disabled in production
- [ ] Error logging configured
- [ ] Database ready (if applicable)

### Build Optimization

- [ ] React build is optimized (`npm run build`)
- [ ] Frontend code is minified
- [ ] Unnecessary dependencies removed
- [ ] Bundle size is acceptable

## ✅ Final Testing

### End-to-End Test

- [ ] Start both frontend and backend
- [ ] Open frontend in browser
- [ ] Upload a test PDF file
- [ ] View highlighted sentences
- [ ] Generate MCQs successfully
- [ ] Download modified PDF
- [ ] All features work without errors

### Error Scenarios

- [ ] Test with invalid file type
- [ ] Test with very large file
- [ ] Test with corrupted file
- [ ] Disconnect backend and try API call
- [ ] Check error messages are helpful

### Browser Compatibility

- [ ] Test in Chrome/Chromium
- [ ] Test in Firefox
- [ ] Test in Safari (if applicable)
- [ ] Test in Edge (if applicable)
- [ ] Responsive design works on mobile

## ✅ Documentation for Team

### Onboarding Documents

- [ ] Setup guide is clear
- [ ] API documentation is complete
- [ ] Project structure is explained
- [ ] Troubleshooting guide is helpful
- [ ] Developer guidelines included

### Code Documentation

- [ ] Functions have docstrings
- [ ] Complex logic is commented
- [ ] API routes are documented
- [ ] Component purposes are clear

## ✅ Monitoring & Logging

### Logging Setup

- [ ] Backend logs are recorded
- [ ] Frontend logs are visible in console
- [ ] Error messages are informative
- [ ] Performance metrics available (optional)

### Debugging Tools

- [ ] Browser DevTools available
- [ ] Backend debug mode available
- [ ] Can view network requests
- [ ] Can view backend output

## Completion Status

- **Total Items**: 150+
- **Completed**: **_ / _**
- **Percentage**: \_\_\_ %

## Notes

Use this space to note any issues, workarounds, or special configurations:

```
_________________________________________________________________

_________________________________________________________________

_________________________________________________________________

_________________________________________________________________

```

## Sign-Off

- [ ] Application is ready for development
- [ ] Application is ready for testing
- [ ] Application is ready for deployment

**By**: ********\_\_\_******** **Date**: ********\_\_\_********

---

## Quick Reference

### If Something Goes Wrong

1. **Backend won't start**: Check Python, virtual environment, dependencies
2. **Frontend won't connect**: Check API URL in `.env`, backend running
3. **File upload fails**: Check uploads folder, file type, file size
4. **MCQ generation slow**: Check Ollama, document size
5. **Port already in use**: Kill process on port or change port

### Common Commands

```bash
# Frontend
npm install         # Install dependencies
npm start          # Start development server
npm run build      # Create production build

# Backend
pip install -r requirements.txt    # Install dependencies
python app.py                      # Run development server
ollama pull mistral                # Download AI model
ollama list                        # List available models
```

---

**Last Updated**: April 2026
**Version**: 1.0
