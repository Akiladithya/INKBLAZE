from flask import Flask, request, jsonify
import os
from flask_cors import CORS
from config import config
from utils import (
    generate_mcqs_with_ollama,
    extract_text_from_pdf,
    extract_text_from_docx,
    extract_important_sentences,
    highlight_pdf,
    allowed_file
)

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Load configuration
app.config.from_object(config)

# Ensure folder for file uploads exists
if not os.path.exists(app.config['UPLOAD_FOLDER']):
    os.makedirs(app.config['UPLOAD_FOLDER'])

@app.route('/highlight-text', methods=['POST'])
def highlight_text():
    """Highlight important sentences in a document and generate MCQs."""
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400

    file = request.files['file']
    if not file or file.filename == '':
        return jsonify({'error': 'No file provided'}), 400

    if not allowed_file(file.filename):
        return jsonify({'error': 'Unsupported file type. Only PDF and DOCX are supported'}), 400

    try:
        # Save the file to the server
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
        file.save(file_path)

        # Check file type and extract text accordingly
        file_extension = file.filename.split('.')[-1].lower()

        if file_extension == 'pdf':
            full_text = extract_text_from_pdf(file_path)
        elif file_extension == 'docx':
            full_text = extract_text_from_docx(file_path)
        else:
            return jsonify({'error': 'Unsupported file type'}), 400

        # Extract important sentences
        important_sentences, sentences, important_indices = extract_important_sentences(
            full_text, percentile=75
        )

        highlighted_text = ""
        mcq_text = "\n\nGenerated MCQs:\n"

        # Generate MCQs for important sentences
        for sentence in important_sentences:
            highlighted_text += f"=> {sentence}\n"
            mcq_generated = generate_mcqs_with_ollama(sentence, 1)  # Generate 1 MCQ per sentence
            mcq_text += f"\n{mcq_generated}\n"

        if file_extension == 'pdf':
            # For PDFs, highlight important sentences and add MCQs
            output_pdf_path = highlight_pdf(file_path, important_sentences, mcq_text)
            return jsonify({
                'highlighted_text': highlighted_text,
                'output_pdf_path': output_pdf_path,
                'status': 'success'
            }), 200
        else:
            # For DOCX, just return the highlighted sentences and MCQs
            return jsonify({
                'highlighted_text': highlighted_text,
                'mcq_text': mcq_text,
                'status': 'success'
            }), 200

    except Exception as e:
        return jsonify({'error': f"Error processing file: {str(e)}"}), 500

@app.route('/generate-mcqs', methods=['POST'])
def generate_mcqs():
    """Generate MCQs from an uploaded document."""
    if 'file' not in request.files or 'num_questions' not in request.form:
        return jsonify({'error': 'File and num_questions are required'}), 400

    file = request.files['file']
    num_questions = request.form.get('num_questions')

    if not file or file.filename == '' or not num_questions:
        return jsonify({'error': 'Missing file or num_questions parameter'}), 400

    if not allowed_file(file.filename):
        return jsonify({'error': 'Unsupported file type. Only PDF and DOCX are supported'}), 400

    try:
        # Validate num_questions is a positive integer
        try:
            num_q = int(num_questions)
            if num_q <= 0:
                return jsonify({'error': 'num_questions must be a positive integer'}), 400
        except ValueError:
            return jsonify({'error': 'num_questions must be an integer'}), 400

        # Save the file to the server
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
        file.save(file_path)

        # Check file type and extract text accordingly
        file_extension = file.filename.split('.')[-1].lower()

        if file_extension == 'pdf':
            text = extract_text_from_pdf(file_path)
        elif file_extension == 'docx':
            text = extract_text_from_docx(file_path)
        else:
            return jsonify({'error': 'Unsupported file type'}), 400

        # Generate MCQs using Ollama
        mcqs = generate_mcqs_with_ollama(text, num_q)

        return jsonify({'mcqs': mcqs, 'status': 'success'}), 200

    except Exception as e:
        return jsonify({'error': f"Error processing file: {str(e)}"}), 500


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({'status': 'ok', 'message': 'Backend is running'}), 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)
