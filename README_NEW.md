# MCQ Application

A full-stack application for uploading documents (PDF/DOCX), highlighting important sentences, and automatically generating multiple-choice questions (MCQs) using AI.

## Features

- **Document Upload**: Support for PDF and DOCX files (up to 16 MB)
- **Text Highlighting**: Automatically identifies and highlights important sentences using TF-IDF analysis
- **MCQ Generation**: Uses Ollama/Mistral to generate learning questions from documents
- **PDF Annotation**: Modified PDFs with highlights and MCQs
- **Responsive UI**: Built with React for smooth user experience
- **REST API**: Flask backend with comprehensive API endpoints
- **CORS Enabled**: Frontend and backend communication without blocking

## Project Structure

```
pythonproject/
├── src/                           # React Frontend (Create React App)
│   ├── components/
│   │   ├── HighlightedPage.js
│   │   ├── HistoryPage.js
│   │   ├── LandingPage.js
│   │   ├── MCQsPage.js
│   │   └── UploadPage.js
│   ├── services/
│   │   └── api.js                # API service for backend communication
│   ├── App.js
│   ├── index.js
│   └── ...
├── backend/                       # Flask Backend (Python)
│   ├── app.py                    # Main Flask application
│   ├── config.py                 # Configuration settings
│   ├── utils.py                  # Utility functions
│   ├── requirements.txt           # Python dependencies
│   ├── README_SETUP.md            # Backend setup guide
│   └── uploads/                  # Uploaded files (auto-created)
├── public/                        # Static files
├── package.json                   # React dependencies
├── SETUP_GUIDE.md                # Complete setup instructions
├── quickstart.bat                 # Quick start script (Windows)
├── quickstart.sh                  # Quick start script (macOS/Linux)
└── .env.example                   # Environment variables template
```

## Quick Start

### Option 1: Automated (Windows)

```bash
quickstart.bat
```

### Option 2: Automated (macOS/Linux)

```bash
chmod +x quickstart.sh
./quickstart.sh
```

### Option 3: Manual Setup

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.

## Requirements

### Frontend

- Node.js 14+ and npm 6+
- Modern web browser

### Backend

- Python 3.8+
- pip (Python package manager)
- Ollama (with Mistral model)

## Installation & Running

### 1. Frontend Setup

```bash
npm install
cp .env.example .env
npm start
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
# Windows: .\venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### 3. Verify

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Check backend health: `curl http://localhost:5000/health`

## API Endpoints

### Health Check

```
GET /health
```

### Highlight Text

```
POST /highlight-text
Content-Type: multipart/form-data

Form Data:
- file: [PDF or DOCX file]

Response:
{
  "status": "success",
  "highlighted_text": "...",
  "output_pdf_path": "...",
  "mcq_text": "..."
}
```

### Generate MCQs

```
POST /generate-mcqs
Content-Type: multipart/form-data

Form Data:
- file: [PDF or DOCX file]
- num_questions: [integer]

Response:
{
  "status": "success",
  "mcqs": "..."
}
```

## Available Scripts

### Frontend Scripts

- `npm start` - Run development server
- `npm run build` - Create optimized production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

### Backend Scripts

```bash
cd backend
python app.py              # Run development server
FLASK_ENV=production       # Set production mode
gunicorn -w 4 -b 0.0.0.0:5000 app:app  # Run with Gunicorn
```

## Configuration

### Frontend

Edit `.env` to configure:

```
REACT_APP_API_URL=http://localhost:5000
```

### Backend

Edit `backend/config.py` for:

- Upload folder location
- Maximum file size
- Debug mode
- Environment selection

## Troubleshooting

### Backend Issues

- **Ollama connection**: Ensure Ollama is running
  ```bash
  ollama list
  ollama pull mistral
  ```
- **Port conflict**: Change port in `backend/app.py`
- **Dependency issues**: Update pip and reinstall
  ```bash
  python -m pip install --upgrade pip
  ```

### Frontend Issues

- **CORS errors**: Verify backend is running on correct port
- **API not responding**: Check `.env` API_URL is correct
- **Module not found**: Clean install dependencies
  ```bash
  npm cache clean --force
  npm install
  ```

## Performance Notes

- MCQ generation takes 5-30 seconds per sentence
- Large documents (>50 pages) may take longer
- System extracts top 25% of sentences by TF-IDF score
- Maximum file size: 16 MB

## Development

### Adding Features

1. Frontend components in `src/components/`
2. API routes in `backend/app.py`
3. Utility functions in `backend/utils.py`
4. Update API service in `src/services/api.js`

### Testing

```bash
# Frontend
npm test

# Backend (manual testing)
curl -X POST -F "file=@document.pdf" http://localhost:5000/generate-mcqs
```

## Technologies Used

### Frontend

- React 19
- React Router DOM
- Axios (HTTP client)
- React PDF Viewer
- CSS3

### Backend

- Flask 2.3
- Flask-CORS
- PyMuPDF (fitz)
- python-docx
- scikit-learn (TF-IDF)
- NLTK (NLP)
- Ollama (AI)

## Building for Production

### Frontend

```bash
npm run build
```

Output will be in `build/` folder

### Backend

Use Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## License

[Add your license here]

## Support

For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)
For backend documentation, see [backend/README_SETUP.md](backend/README_SETUP.md)
