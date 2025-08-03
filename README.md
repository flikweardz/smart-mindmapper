# Smart MindMapper

A full-stack web application for creating mind maps with support for Arabic, French, and hybrid (mixed-language) documents. The application includes features like instant translation mode and downloadable mind maps in various formats.

## Core Features

1. **File Upload & Text Extraction**
   - Support for PDF and image uploads (JPEG/PNG)
   - PDF parsing with pdf.js to extract text, supporting mixed Arabic (RTL) and French (LTR) blocks
   - Image parsing with Tesseract.js OCR in multi-language mode (`ara+fra`) to handle mixed AR/FR content

2. **Language Detection & Segmentation**
   - Auto-detect sentence/paragraph language (Arabic/French) using AI
   - Tag each block with language information for proper rendering

3. **AI Text Processing**
   - Extract topics, subtopics, and keywords
   - Maintain language context for each block
   - Provide translation capability

4. **Multiple Usage Modes**
   - Memorization Mode: Show keyword-only nodes (color-coded per language)
   - Understanding Mode: Show full details in original languages
   - Review Mode: Generate condensed map of essentials
   - Translation Mode: Translate entire map into Arabic or French
   - Hybrid Learning Mode: Display both original text and translation inside each node

5. **Hybrid Mind Map Rendering**
   - Render Arabic nodes RTL and French nodes LTR in one map
   - Translation mode replaces nodes' text with translated content
   - Hybrid Learning mode shows bilingual nodes

6. **Bilingual UI**
   - Full bilingual interface (Arabic/French toggle)
   - Auto-detect browser language
   - RTL and LTR UI alignment depending on selected interface language

7. **Export & Download**
   - PNG: Visual snapshot of the mind map
   - PDF: Map with selectable text and language formatting
   - JSON: Save map data for later re-import and editing

8. **Dynamic Switching & Editing**
   - Switch between modes dynamically
   - Live editing of nodes

## Tech Stack

- **Frontend:** React.js + TailwindCSS
- **Mind Map Library:** jsMind
- **OCR:** Tesseract.js with `ara+fra` language packs
- **PDF Parsing:** pdf.js
- **AI Processing:** OpenAI GPT or HuggingFace
- **Backend:** Node.js + Express

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Run the setup script to install all dependencies
   ```
   node setup.js
   ```
   This script will:
   - Install dependencies for the root project, frontend, and backend
   - Create necessary directories
   - Copy the `.env.example` file to `.env` if it doesn't exist

3. Configure your environment variables
   - Edit the `.env` file in the backend directory
   - Add your OpenAI API key (required for AI processing)

4. Start the application
   ```
   npm start
   ```
   This will start both the frontend and backend servers concurrently.

### Manual Installation (Alternative)

If you prefer to install dependencies manually:

```
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install

# Start the application
cd ..
npm start
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.