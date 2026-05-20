import pandas as pd
import json
import re
import spacy

print("Loading spacy model (de_core_news_sm)...")
try:
    nlp = spacy.load("de_core_news_sm")
except OSError:
    import spacy.cli
    spacy.cli.download("de_core_news_sm")
    nlp = spacy.load("de_core_news_sm")

def clean_word(w):
    if not isinstance(w, str):
        return ""
    # Remove anything inside parentheses
    w = re.sub(r'\(.*?\)', '', w)
    # Remove anything after a comma
    w = w.split(',')[0]
    return w.strip()

print("Reading Excel file...")
df = pd.read_excel(r'c:\Users\bsivasankaran\Desktop\GenAI\Website project\Vocabulary (1).xlsx')

cleaned_data = []
seen_words = set()

# Process data
for index, row in df.iterrows():
    word_raw = str(row.get('Word (with Article and Plural)', '')).strip()
    if not word_raw or word_raw.lower() == 'nan':
        continue
        
    word = clean_word(word_raw)
    if not word:
        continue
        
    # Deduplicate
    word_lower = word.lower()
    if word_lower in seen_words:
        continue
    seen_words.add(word_lower)
    
    # Extract existing POS or use NLP
    pos = str(row.get('Part of Speech', '')).strip()
    if not pos or pos.lower() == 'nan' or pos.lower() == 'unknown':
        # Use spaCy to tag the word
        # We parse the word (which might include "der", "die", "das" or just the word)
        # If it has an article, it's a Noun.
        doc = nlp(word)
        if len(doc) > 0:
            pos_tag = doc[-1].pos_ # the actual word is usually the last token (e.g. "der Hund")
            if pos_tag == 'NOUN' or pos_tag == 'PROPN':
                pos = 'Noun'
            elif pos_tag == 'VERB' or pos_tag == 'AUX':
                pos = 'Verb'
            elif pos_tag == 'ADJ':
                pos = 'Adjective'
            elif pos_tag == 'ADV':
                pos = 'Adverb'
            elif pos_tag == 'ADP':
                pos = 'Preposition'
            elif pos_tag == 'PRON':
                pos = 'Pronoun'
            elif pos_tag == 'CCONJ' or pos_tag == 'SCONJ':
                pos = 'Conjunction'
            else:
                # Heuristics
                if word[0].isupper():
                    pos = 'Noun'
                elif word.endswith('en'):
                    pos = 'Verb'
                else:
                    pos = 'Noun' # default fallback
        else:
            pos = 'Noun'
            
    # Normalize POS formatting
    pos = pos.capitalize()
    
    # Other fields
    level = str(row.get('Level', 'A1')).strip()
    if not level or level.lower() == 'nan':
        level = 'A1'
        
    meaning = str(row.get('Meaning', '')).strip()
    meanings = [m.strip() for m in meaning.split(',')] if meaning and meaning.lower() != 'nan' else []
    
    example = str(row.get('Usage', '')).strip()
    examples = [example] if example and example.lower() != 'nan' else []
    
    article = ""
    if word.startswith('der '): article = 'der'; word = word[4:]
    elif word.startswith('die '): article = 'die'; word = word[4:]
    elif word.startswith('das '): article = 'das'; word = word[4:]
    
    item = {
        "id": f"word_{index}",
        "word_raw": word_raw,
        "word": word,
        "article": article,
        "plural": "",
        "pos": pos,
        "meanings": meanings,
        "synonyms": [],
        "examples": examples,
        "level": level,
        "tags": [level, pos]
    }
    
    cleaned_data.append(item)

print(f"Extracted {len(cleaned_data)} unique words.")
verbs = [d for d in cleaned_data if d['pos'] == 'Verb']
print(f"Total verbs identified: {len(verbs)}")

with open('data.json', 'w', encoding='utf-8') as f:
    json.dump(cleaned_data, f, indent=2, ensure_ascii=False)
print("Saved to data.json")
