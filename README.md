# AnimeGANv3 Web Interface

A modern web application for transforming portraits into anime‑style artwork using the AnimeGANv3 neural style transfer model. The interface provides a clean, responsive experience with real‑time processing feedback, style selection, image history, and before/after comparison.

## Features

- Upload images via drag & drop or file browser.
- Real‑time image preview before submission.
- Selection of anime styles (default, Makoto Shinkai, Studio Ghibli, Paprika) passed to the backend.
- Configurable output quality.
- Before/after slider to compare original and transformed images.
- Persistent history of recent transformations stored in localStorage.
- Export results in PNG, WebP, or copy image URL.
- Download processed image in high quality.
- Fully responsive, glass‑morphic UI with subtle animations.

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (vanilla)
- **Backend**: Python, Flask (presumed, based on the `/process` endpoint)
- **Styling**: Custom CSS with CSS variables, backdrop‑filter, keyframe animations
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Inter)

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/animeganv3-webui.git
   cd animeganv3-webui
Install backend dependencies (example for Flask):

bash
pip install -r requirements.txt
Run the Flask application:

bash
python app.py
Open http://localhost:5000 in your browser.

Project Structure
text
.
├── app.py                  # Flask backend (handles /process)
├── static/
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   └── js/
│       └── script.js       # Frontend logic
├── templates/
│   └── index.html          # Main HTML template
└── requirements.txt
Usage
Click the upload area or drag an image onto it.

Optionally select a style and adjust quality.

Click “Generate Anime Art” – the image will be sent to the backend.

After processing, the original and transformed images appear side‑by‑side.

Use the before/after slider to compare details.

Download the result in PNG or WebP, share via Web Share API, or copy the image URL.

Recent transformations are saved in the history panel for quick access.

Notes
The backend endpoint /process expects a POST request with a file field and optional style and quality parameters. It must return JSON containing original and result URLs (relative paths to the saved images).

The frontend does not depend on any external libraries except Font Awesome and Google Fonts.

License
MIT
