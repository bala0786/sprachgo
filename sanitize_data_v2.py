import json
import re
import os
import shutil

def clean_word_from_raw(entry):
    word_raw = entry.get('word_raw', '').strip()
    if not word_raw:
        return entry

    # 1. Clean leading bullets
    word = re.sub(r'^\u2022\s*', '', word_raw).strip()
    
    # 2. Fix known encoding issues
    word = word.replace('Geschwindigkeitsbeschrnkung', 'Geschwindigkeitsbeschränkung')

    # 3. Check for separable verb slashes: e.g. "an/spornen" or "aus/blende"
    # Match pattern: letters/letters (no spaces around slash)
    match_sep = re.match(r'^([a-zA-ZäöüßÄÖÜ]+)/([a-zA-ZäöüßÄÖÜ]+)$', word)
    if match_sep:
        prefix, stem = match_sep.group(1), match_sep.group(2)
        prefixes = {'an', 'auf', 'aus', 'ein', 'los', 'mit', 'um', 'vor', 'zu', 'ab', 'bei', 'durch', 'her', 'hin', 'nach', 'über', 'unter', 'weg', 'fort', 'heran', 'herauf', 'heraus', 'herunter', 'hinauf', 'hinaus', 'hinunter'}
        if prefix.lower() in prefixes:
            word = prefix + stem
            entry['pos'] = 'Verb'

    # Handle parenthetical parts, e.g. "auf/schieben (er schob auf...)"
    match_sep_paren = re.match(r'^([a-zA-ZäöüßÄÖÜ]+)/([a-zA-ZäöüßÄÖÜ]+)\s+(\(.*\))$', word)
    if match_sep_paren:
        prefix, stem, paren = match_sep_paren.group(1), match_sep_paren.group(2), match_sep_paren.group(3)
        prefixes = {'an', 'auf', 'aus', 'ein', 'los', 'mit', 'um', 'vor', 'zu', 'ab', 'bei', 'durch', 'her', 'hin', 'nach', 'über', 'unter', 'weg', 'fort', 'heran', 'herauf', 'heraus', 'herunter', 'hinauf', 'hinaus', 'hinunter'}
        if prefix.lower() in prefixes:
            word = prefix + stem
            entry['pos'] = 'Verb'

    # 4. Handle slash alternatives in single words: e.g. "chic/schick", "Ski/Schi", "Soße/Sauce"
    if '/' in word and ' ' not in word:
        parts = [p.strip() for p in word.split('/') if p.strip()]
        if len(parts) > 1:
            word = parts[0]
            synonyms = entry.get('synonyms', [])
            for p in parts[1:]:
                if p not in synonyms:
                    synonyms.append(p)
            entry['synonyms'] = synonyms

    # 5. Handle articles in the word string itself (e.g., "das/der Sahne")
    word_parts = word.split(' ')
    if len(word_parts) > 1 and word_parts[0].lower() in ['der', 'die', 'das', 'das/der', 'der/die']:
        if not entry.get('article'):
            entry['article'] = word_parts[0].replace('das/der', 'die').replace('der/die', 'die')
        word = ' '.join(word_parts[1:])

    # 6. Handle male/female nouns: e.g., "der Chef, -s / die Chefin, -nen"
    if '/' in word_raw and ('der' in word_raw.lower() or 'die' in word_raw.lower() or 'das' in word_raw.lower()):
        m = re.match(r'^(der|die|das)\s+([a-zA-ZäöüßÄÖÜ]+)(?:,\s*([^\s/]+))?\s*/\s*(der|die|das)\s+([a-zA-ZäöüßÄÖÜ]+)', word_raw)
        if m:
            art, noun, plur, art2, noun2 = m.group(1), m.group(2), m.group(3), m.group(4), m.group(5)
            word = noun
            entry['article'] = art
            if plur:
                entry['plural'] = plur
            syns = entry.get('synonyms', [])
            female_phrase = f"{art2} {noun2}"
            if female_phrase not in syns:
                syns.append(female_phrase)
            entry['synonyms'] = syns

    # Clean up trailing commas or whitespace
    word = word.rstrip(',').strip()
    entry['word'] = word
    return entry

def main():
    if not os.path.exists('data.json.bak'):
        print("Backing up data.json to data.json.bak...")
        shutil.copyfile('data.json', 'data.json.bak')
        
    with open('data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    print(f"Loaded {len(data)} words.")
    
    cleaned_data = []
    changes = 0
    
    for entry in data:
        original_word = entry.get('word', '')
        original_pos = entry.get('pos', '')
        
        cleaned_entry = clean_word_from_raw(entry.copy())
        
        if original_word != cleaned_entry.get('word') or original_pos != cleaned_entry.get('pos'):
            changes += 1
            if changes <= 20:
                print(f"Sanitized: '{original_word}' (raw: '{entry.get('word_raw')}') -> '{cleaned_entry.get('word')}' [{cleaned_entry.get('pos')}]")
                
        cleaned_data.append(cleaned_entry)
        
    print(f"\nTotal entries sanitized: {changes}")
    
    with open('data.json', 'w', encoding='utf-8') as f:
        json.dump(cleaned_data, f, ensure_ascii=False, indent=2)
        
    print("Saved sanitized database to data.json")

if __name__ == '__main__':
    main()
