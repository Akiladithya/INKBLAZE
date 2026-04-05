# Utility functions for the Flask backend

import os
import fitz  # PyMuPDF
import nltk
from nltk.tokenize import sent_tokenize
from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np
import ollama
from docx import Document

# Ensure NLTK resources are downloaded
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')


def generate_mcqs_with_ollama(sentence, num_questions):
    """
    Generate MCQs using Mistral (Ollama).
    
    Args:
        sentence (str): The sentence to generate MCQs from
        num_questions (int): Number of questions to generate
    
    Returns:
        str: Generated MCQs
    """
    prompt = f"Generate {num_questions} multiple-choice questions from the following sentence:\n\n{sentence}\n\nEach MCQ should have 4 options, with one correct answer marked clearly."
    response = ollama.chat(model="mistral", messages=[{"role": "user", "content": prompt}])
    return response['message']['content']


def extract_text_from_docx(file_path):
    """
    Extract text from a DOCX file.
    
    Args:
        file_path (str): Path to the DOCX file
    
    Returns:
        str: Extracted text
    """
    doc = Document(file_path)
    text = ""
    for para in doc.paragraphs:
        text += para.text + "\n"
    return text


def extract_text_from_pdf(file_path):
    """
    Extract text from a PDF file.
    
    Args:
        file_path (str): Path to the PDF file
    
    Returns:
        str: Extracted text
    """
    doc = fitz.open(file_path)
    full_text = ""
    for page_num in range(doc.page_count):
        page = doc.load_page(page_num)
        full_text += page.get_text("text")
    doc.close()
    return full_text


def extract_important_sentences(text, percentile=75):
    """
    Extract important sentences from text using TF-IDF scoring.
    
    Args:
        text (str): The input text
        percentile (int): The percentile threshold (0-100)
    
    Returns:
        tuple: (important_sentences, sentences, important_indices)
    """
    sentences = sent_tokenize(text)
    
    if len(sentences) == 0:
        return [], [], []
    
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform(sentences)
    sentence_scores = np.array(tfidf_matrix.sum(axis=1)).flatten()
    
    threshold = np.percentile(sentence_scores, percentile)
    important_indices = np.where(sentence_scores >= threshold)[0]
    
    important_sentences = [sentences[i] for i in important_indices]
    
    return important_sentences, sentences, important_indices


def highlight_pdf(file_path, important_sentences, mcq_text):
    """
    Highlight important sentences in a PDF and add MCQs.
    
    Args:
        file_path (str): Path to the PDF file
        important_sentences (list): List of sentences to highlight
        mcq_text (str): MCQ text to append to the document
    
    Returns:
        str: Path to the output PDF
    """
    doc = fitz.open(file_path)
    
    for sentence in important_sentences:
        for page_num in range(doc.page_count):
            page = doc.load_page(page_num)
            text_instances = page.search_for(sentence)
            for rect in text_instances:
                page.add_highlight_annot(rect)
    
    # Insert MCQs in the last page
    doc.insert_page(len(doc), text=mcq_text)
    
    # Save the modified PDF
    output_pdf_path = os.path.join(os.path.dirname(file_path), 'highlighted_with_mcqs.pdf')
    doc.save(output_pdf_path)
    doc.close()
    
    return output_pdf_path


def allowed_file(filename):
    """
    Check if the file extension is allowed.
    
    Args:
        filename (str): The filename to check
    
    Returns:
        bool: True if allowed, False otherwise
    """
    allowed_extensions = {'pdf', 'docx'}
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in allowed_extensions
