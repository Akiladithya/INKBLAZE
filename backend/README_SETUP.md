# MCQ App Backend Setup Guide

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Ollama (for MCQ generation using Mistral model)

## Installation Steps

### 1. Create a Python Virtual Environment

**On Windows (PowerShell/CMD):**

```bash
python -m venv venv
.\venv\Scripts\activate
```

**On macOS/Linux:**

```bash
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Install and Setup Ollama

1. Download Ollama from [https://ollama.ai](https://ollama.ai)
2. Install it on your system
3. Start the Ollama service (it should run in the background)
4. Download the Mistral model:
   ```bash
   ollama pull mistral
   ```

### 4. Run the Flask Backend

```bash
python app.py
```

The backend will start on `http://localhost:5000`

## API Endpoints

### 1. Health Check

- **Endpoint:** `GET /health`
- **Description:** Check if the backend is running
- **Response:**
  ```json
  {
    "status": "ok",
    "message": "Backend is running"
  }
  ```

### 2. Highlight Text

- **Endpoint:** `POST /highlight-text`
- **Description:** Upload a PDF or DOCX file to highlight important sentences and generate MCQs
- **Request:**
  - Form data with file upload (field name: `file`)
  - Supported formats: PDF, DOCX
- **Response:**
  ```json
  {
    "status": "success",
    "highlighted_text": "...",
    "output_pdf_path": "path/to/highlighted_with_mcqs.pdf",
    "mcq_text": "..."
  }
  ```

### 3. Generate MCQs

- **Endpoint:** `POST /generate-mcqs`
- **Description:** Generate MCQs from an uploaded document
- **Request:**
  - Form data with:
    - `file`: The document (PDF or DOCX)
    - `num_questions`: Number of questions to generate (integer)
- **Response:**
  ```json
  {
    "status": "success",
    "mcqs": "..."
  }
  ```

## Configuration

The backend uses environment-based configuration. Set the `FLASK_ENV` variable to change configuration:

```bash
# Development (default)
set FLASK_ENV=development
python app.py

# Production
set FLASK_ENV=production
python app.py

# Testing
set FLASK_ENV=testing
python app.py
```

## Troubleshooting

### Ollama Connection Error

- Make sure Ollama is running in the background
- Check if the Mistral model is downloaded: `ollama list`
- Try pulling the model again: `ollama pull mistral`

### File Upload Errors

- Check that the `uploads/` folder exists and has write permissions
- Maximum file size is 16 MB (configurable in `config.py`)
- Only PDF and DOCX files are supported

### NLTK Data Missing

- The backend will automatically download required NLTK resources on first run
- If you encounter errors, delete the `nltk_data` folder and restart the app

## Development

### Project Structure

```
backend/
├── app.py              # Main Flask application
├── config.py           # Configuration settings
├── utils.py            # Utility functions
├── requirements.txt    # Python dependencies
├── .gitignore          # Git ignore file
├── README_SETUP.md     # This file
└── uploads/            # Uploaded files (auto-created)
```

### Adding New Endpoints

1. Create a new route in `app.py`
2. Add helper functions to `utils.py` if needed
3. Ensure proper error handling and CORS headers
4. Test with tools like Postman or curl

### Testing Endpoints

**Using curl:**

```bash
# Health check
curl http://localhost:5000/health

# Upload and highlight
curl -X POST -F "file=@document.pdf" http://localhost:5000/highlight-text

# Generate MCQs
curl -X POST -F "file=@document.pdf" -F "num_questions=5" http://localhost:5000/generate-mcqs
```

## Performance Notes

- The TF-IDF algorithm extracts the top 25% of sentences by importance
- MCQ generation may take time depending on the document size and Ollama's performance
- Consider implementing async processing for large files in production

## Security Considerations

- Files are stored in the `uploads/` folder - consider cleaning them periodically
- Validate file uploads thoroughly
- In production, use a proper file storage service (S3, etc.)
- Implement proper authentication if needed

## Frontend Integration

The React frontend should make requests to:

- `http://localhost:5000/highlight-text` for highlighting
- `http://localhost:5000/generate-mcqs` for MCQ generation
- CORS is enabled for all routes by default

See the React app for example implementations.
