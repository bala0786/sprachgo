# DeutschMeister | German Learning Platform

A comprehensive, production-ready German learning platform built with Vanilla JS, Bootstrap 5, HTML5, and CSS3. 
It supports thousands of vocabulary words, features an adaptive quiz system, includes a grammar guide for CEFR A1-C1, and leverages local storage for spaced repetition tracking.

## Features

- **Vocabulary Engine**: Filter, search, and view over 40,000 unique German words.
- **Grammar Engine**: Static reference guides spanning levels A1 to C1.
- **Practice Arena**: Dynamic quizzes covering vocabulary meanings, noun articles, and more.
- **Intelligence Layer**: Tracks your saved words and quiz progress locally (No database needed).
- **Pronunciation**: Integrated Web Speech API for German pronunciation.
- **Enterprise Features**: Export your saved vocabulary lists directly to CSV.
- **Modern UI**: Dark/Light mode toggle, dynamic filtering, Bootstrap 5 UI.

## Setup Instructions

### 1. Data Pipeline (Optional, already run)
If you need to re-process the raw Excel vocabulary file:
1. Ensure Python 3 is installed.
2. Install requirements: `pip install pandas openpyxl`
3. Run `python data_pipeline.py`.
4. This will generate `data.json` based on the raw `Vocabulary (1).xlsx`.

### 2. Running the Web Platform
Since the app uses ES6 Modules (`type="module"`) and `fetch` to load the local `data.json`, you cannot open `index.html` directly via `file://`. You must serve it over HTTP.

#### Using Python
If you have Python installed, simply open a terminal in the `german-learning-platform` directory and run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

#### Using Node.js
If you have Node installed, you can use `http-server` or `live-server`:
```bash
npx live-server
```

## Architecture
- `index.html` - The main structure.
- `styles.css` - Custom styling and dark mode rules.
- `js/main.js` - Application entry point.
- `js/dataLoader.js` - Fetches JSON dataset.
- `js/vocabulary.js` - Handles vocabulary rendering and filtering.
- `js/grammar.js` - Renders the Grammar guide.
- `js/practice.js` - Generates quizzes.
- `js/intelligence.js` - Handles SRS and localStorage logic.
- `js/audio.js` - Web Speech API wrapper.
- `js/enterprise.js` - Handles CSV exporting.
