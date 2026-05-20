import os
import json
import uuid
import time
import google.generativeai as genai

# Setup your API key here or via environment variable
API_KEY = os.environ.get("GOOGLE_API_KEY", "YOUR_GEMINI_API_KEY_HERE")

def setup_gemini():
    if API_KEY == "YOUR_GEMINI_API_KEY_HERE":
        print("ERROR: Please edit this script and add your Gemini API Key at the top.")
        return None
    genai.configure(api_key=API_KEY)
    # Using gemini-1.5-flash for speed and cost effectiveness, but pro can be used for better quality
    model = genai.GenerativeModel('gemini-1.5-flash')
    return model

def generate_vocab_batch(model, level, count=50):
    prompt = f"""
    You are an expert German language teacher.
    Generate a JSON list of {count} advanced German vocabulary words specifically for CEFR level {level}.
    Do NOT include basic A1/A2 words. Focus strictly on academic, professional, and advanced vocabulary.
    Ensure there are no duplicates within the list.
    
    Output ONLY a valid JSON array of objects. No markdown formatting, no backticks, no explanations.
    
    Each object must have the exact following structure:
    {{
        "word": "string (the German word, e.g. 'auswirken')",
        "word_raw": "string (the German word in lowercase, e.g. 'auswirken')",
        "article": "string (der, die, or das if it's a noun, otherwise null)",
        "plural": "string (plural form if noun, else null)",
        "pos": "string (Noun, Verb, Adjective, Adverb, Conjunction, Preposition)",
        "level": "{level}",
        "meanings": ["string (primary english meaning)", "string (secondary english meaning)"],
        "examples": [
            {{
                "german": "string (a complex B2/C1 level example sentence)",
                "english": "string (english translation of the sentence)"
            }}
        ],
        "synonyms": ["string", "string"]
    }}
    """
    
    print(f"Requesting {count} {level} words from Gemini...")
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        
        # Clean up markdown if the model hallucinates it despite instructions
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
            
        words = json.loads(text.strip())
        return words
    except Exception as e:
        print(f"Error generating words: {e}")
        # Print raw text for debugging if JSON fails
        if 'text' in locals():
            print("Raw text received:")
            print(text[:500] + "...")
        return []

def main():
    print("==================================================")
    print("   AI Vocabulary Generator (B1, B2, C1)")
    print("==================================================")
    
    model = setup_gemini()
    if not model:
        return
        
    print("\nLevels available: B1, B2, C1")
    level = input("Which level would you like to generate? (e.g. B2): ").strip().upper()
    if level not in ['B1', 'B2', 'C1']:
        print("Invalid level. Please choose B1, B2, or C1.")
        return
        
    try:
        count = int(input("How many words to generate in this batch? (Max 100): ").strip())
    except ValueError:
        count = 50
        
    new_words = generate_vocab_batch(model, level, count)
    
    if not new_words:
        print("Failed to generate words.")
        return
        
    print(f"\nSuccessfully generated {len(new_words)} words!")
    
    # Process and append to data.json
    try:
        with open('data.json', 'r', encoding='utf-8') as f:
            data = json.load(f)
    except FileNotFoundError:
        data = []
        
    # Get existing words to avoid duplicates
    existing_words = {entry['word_raw'].lower() for entry in data}
    
    added = 0
    for entry in new_words:
        word_raw = entry.get('word_raw', '').lower()
        if word_raw and word_raw not in existing_words:
            # Assign a unique ID
            entry['id'] = f"ai_{uuid.uuid4().hex[:8]}"
            data.append(entry)
            added += 1
            existing_words.add(word_raw)
            print(f" + {entry['word']}")
        else:
            print(f" - Skipped duplicate: {entry.get('word')}")
            
    if added > 0:
        with open('data.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"\nSaved {added} new {level} words to data.json.")
    else:
        print("\nNo new words were added (all were duplicates).")

if __name__ == '__main__':
    main()
