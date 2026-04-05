# MCQ Application - Complete Setup Guide

This document provides comprehensive instructions for setting up and running the complete MCQ application (frontend + backend).

## Project Structure

```
pythonproject/
├── src/                    # React Frontend
│   ├── components/         # React components
│   ├── services/           # API services (api.js)
│   ├── App.js
│   ├── index.js
│   └── ...
├── backend/                # Flask Backend (Python)
│   ├── app.py
│   ├── config.py
│   ├── utils.py
│   ├── requirements.txt
│   ├── uploads/            # Uploaded files
│   └── README_SETUP.md
├── public/                 # Static files
├── package.json           # React dependencies
├── .env.example           # Environment variables template
└── README.md              # Main README
```

## Prerequisites

### For Frontend

- Node.js 14+ and npm 6+
- Modern web browser

### For Backend

- Python 3.8+
- pip (Python package manager)
- Ollama (for MCQ generation)

## Setup Instructions

### Step 1: Frontend Setup

1. Install Node.js dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file for environment variables:

   ```bash
   cp .env.example .env
   ```

3. (Optional) Update `.env` if your backend runs on a different URL:
   ```
   REACT_APP_API_URL=http://localhost:5000
   ```

### Step 2: Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Create a Python virtual environment:
   - **Windows:**
     ```bash
     python -m venv venv
     .\venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. Install Python dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Install and setup Ollama:
   - Download from https://ollama.ai
   - Install on your system
   - Pull the Mistral model:
     ```bash
     ollama pull mistral
     ```

### Step 3: Running the Application

#### Terminal 1: Start the Flask Backend

```bash
# From the project root, navigate to backend
cd backend

# Activate virtual environment (if not already)
# Windows: .\venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

# Run the Flask app
python app.py
```

The backend will be available at `http://localhost:5000`

#### Terminal 2: Start the React Frontend

```bash
# From the project root (in a new terminal)
npm start
```

The frontend will open at `http://localhost:3000`

### Step 4: Verify Setup

1. Check backend health:

   ```bash
   curl http://localhost:5000/health
   ```

   Expected response:

   ```json
   { "status": "ok", "message": "Backend is running" }
   ```

2. Use the React app to upload documents and generate MCQs

## Features

### Frontend (React)

- Upload documents (PDF/DOCX)
- View highlighted important sentences
- Generate MCQs from documents
- Display MCQs and highlighted text
- Download modified PDFs with highlights

### Backend (Flask)

- File upload handling (PDF/DOCX)
- Text extraction from documents
- Important sentence extraction using TF-IDF
- MCQ generation using Ollama/Mistral
- PDF annotation with highlights
- CORS support for frontend communication

## Environment Configuration

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000
```

### Backend (Flask Environment Variables)

```bash
# Development
set FLASK_ENV=development

# Production
set FLASK_ENV=production
```

## Available API Endpoints

### Health Check

```
GET /health
```

### Highlight Text and Generate MCQs

```
POST /highlight-text
Content-Type: multipart/form-data
- file: [PDF or DOCX file]

Response:
{
  "status": "success",
  "highlighted_text": "...",
  "output_pdf_path": "...",
  "mcq_text": "..."
}
```

### Generate MCQs Only

```
POST /generate-mcqs
Content-Type: multipart/form-data
- file: [PDF or DOCX file]
- num_questions: [number]

Response:
{
  "status": "success",
  "mcqs": "..."
}
```

## Building for Production

### Frontend Build

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

### Backend Deployment

For production deployment:

1. Update `config.py` with production settings
2. Use a production WSGI server like Gunicorn:
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

## Troubleshooting

### Backend Issues

**Problem:** Ollama connection error

- **Solution:** Ensure Ollama is running and Mistral model is installed
  ```bash
  ollama list
  ollama pull mistral
  ```

**Problem:** Python dependencies won't install

- **Solution:** Use Python 3.8+ and ensure pip is updated
  ```bash
  python -m pip install --upgrade pip
  pip install -r requirements.txt
  ```

**Problem:** Port 5000 already in use

- **Solution:** Change the port in `backend/app.py`:
  ```python
  app.run(debug=True, port=5001)  # Use port 5001
  ```
  Also update `REACT_APP_API_URL` in `.env`

### Frontend Issues

**Problem:** API requests fail with CORS error

- **Solution:** Ensure backend is running and REACT_APP_API_URL is correct

  ```bash
  # Check backend is running
  curl http://localhost:5000/health

  # Verify .env has correct URL
  cat .env
  ```

**Problem:** npm start doesn't work

- **Solution:** Clear npm cache and reinstall
  ```bash
  npm cache clean --force
  npm install
  npm start
  ```

## File Upload Limitations

- Maximum file size: 16 MB (configurable in `backend/config.py`)
- Supported formats: PDF, DOCX
- Uploaded files are stored in `backend/uploads/`

## Performance Notes

- MCQ generation may take several seconds depending on document size
- Large documents (>50 pages) may take longer to process
- The system extracts top 25% of sentences by importance (TF-IDF score)

## Development Tips

### Adding New Frontend Components

1. Create component in `src/components/`
2. Import API functions from `src/services/api.js`
3. Handle loading, error, and success states

### Adding New Backend Endpoints

1. Create endpoint in `backend/app.py`
2. Add helper functions to `backend/utils.py`
3. Ensure proper error handling and CORS headers
4. Test with curl or Postman

### Debugging

- Frontend: Check browser console (F12) for errors
- Backend: Check terminal console for error messages
- Enable debug mode in backend: `app.run(debug=True)`

## Next Steps

1. Customize React components for your needs
2. Add user authentication if required
3. Implement database storage for questions and results
4. Add more document formats (TXT, RTF, etc.)
5. Improve MCQ generation with fine-tuning

## Support

For issues or questions:

1. Check error messages in both frontend and backend consoles
2. Review the [Flask Backend Setup Guide](./backend/README_SETUP.md)
3. Ensure all dependencies are correctly installed
4. Verify Ollama is properly configured

## License

[Add your license information here]
