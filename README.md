📄 PDF Highlight & MCQ Generator

AI-powered application that:

Uploads a PDF
Extracts important sentences
Highlights them in the original PDF
Generates MCQs from highlighted content
Allows downloading the highlighted PDF

Built using:

React (Frontend)
Python Flask (Backend)
PyMuPDF (PDF highlighting)
NLP + LLM (MCQ generation)
🚀 Features
📤 Upload PDF
🧠 Extract important sentences
✏️ Highlight important text
❓ Generate MCQs
📥 Download highlighted PDF
⚡ Fast local processing
🤖 AI-based summarization
🏗️ Project Structure
project-root
│
├── backend
│   ├── main.py
│   ├── highlight.py
│   ├── mcq_generator.py
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
└── README.md
⚙️ Backend Setup (Flask)
1. Navigate to backend
cd backend
2. Create virtual environment
python -m venv venv
3. Activate

Windows

venv\Scripts\activate

Mac/Linux

source venv/bin/activate
4. Install dependencies
pip install -r requirements.txt
5. Run server
python main.py

Server runs at:

http://localhost:5000
⚛️ Frontend Setup (React)
1. Go to frontend
cd frontend
2. Install packages
npm install
3. Run
npm start

Frontend runs at:

http://localhost:3000
🔌 API Endpoints
Upload + Highlight PDF
POST /upload

Returns:

highlighted PDF
extracted sentences
MCQs
Download highlighted PDF
GET /download/<filename>
🧪 Example Flow

1 Upload PDF
2 Backend extracts key sentences
3 Sentences highlighted in PDF
4 MCQs generated
5 Highlighted PDF returned
6 User downloads file

🖼️ Output
Highlighted PDF
MCQ Questions
Important Sentences
📦 Requirements

Python 3.9+

Libraries:

Flask
PyMuPDF
nltk
scikit-learn
ollama (optional)
🎯 Future Improvements
Chat with PDF
Select text manually
Export MCQs to PDF
Cloud deployment
User authentication
Multiple PDF support
