import json
import re
import os
import shutil
import sys

# Ensure UTF-8 printing in terminal to avoid charmap encoding errors
try:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

def repair_entry(entry):
    word_raw = entry.get('word_raw', '').strip()
    word = entry.get('word', '').strip()
    if not word_raw:
        return entry
        
    # Clean leading bullets
    clean_raw = re.sub(r'^\u2022\s*', '', word_raw).strip()
    
    # 1. Repair separable verbs: e.g. "an/spornen", "aus/händigen", "ein/setzen"
    match_sep = re.match(r'^([a-zA-ZäöüßÄÖÜ]+)/([a-zA-ZäöüßÄÖÜ]+)$', clean_raw)
    if match_sep:
        prefix, stem = match_sep.group(1), match_sep.group(2)
        prefixes = {'an', 'auf', 'aus', 'ein', 'los', 'mit', 'um', 'vor', 'zu', 'ab', 'bei', 'durch', 'her', 'hin', 'nach', 'über', 'unter', 'weg', 'fort', 'heran', 'herauf', 'heraus', 'herunter', 'hinauf', 'hinaus', 'hinunter'}
        if prefix.lower() in prefixes and stem.lower().endswith(('en', 'ern', 'eln')):
            entry['word'] = prefix + stem
            entry['pos'] = 'Verb'
            return entry

    # Handle parenthetical parts, e.g. "auf/schieben (er schob auf...)"
    match_sep_paren = re.match(r'^([a-zA-ZäöüßÄÖÜ]+)/([a-zA-ZäöüßÄÖÜ]+)\s+(\(.*\))$', clean_raw)
    if match_sep_paren:
        prefix, stem = match_sep_paren.group(1), match_sep_paren.group(2)
        prefixes = {'an', 'auf', 'aus', 'ein', 'los', 'mit', 'um', 'vor', 'zu', 'ab', 'bei', 'durch', 'her', 'hin', 'nach', 'über', 'unter', 'weg', 'fort', 'heran', 'herauf', 'heraus', 'herunter', 'hinauf', 'hinaus', 'hinunter'}
        if prefix.lower() in prefixes and stem.lower().endswith(('en', 'ern', 'eln')):
            entry['word'] = prefix + stem
            entry['pos'] = 'Verb'
            return entry

    # 2. Repair prepositional phrases that got truncated to a short word
    if len(word) <= 5 and '/' in clean_raw and ' ' in clean_raw:
        is_noun_phrase = clean_raw.lower().startswith(('der ', 'die ', 'das ', 'ein ', 'eine '))
        is_table = clean_raw.startswith('|')
        if not is_noun_phrase and not is_table:
            entry['word'] = clean_raw
            return entry
        
    # 3. Clean any entry that starts with a bullet in 'word'
    if word.startswith('•'):
        word = re.sub(r'^\u2022\s*', '', word).strip()
        
    # 4. Clean leading numbers (e.g. "4 der/die Besitzer/in" -> "Besitzer")
    word = re.sub(r'^\d+\s+(der|die|das|den|dem)\s+', '', word).strip()
    word = re.sub(r'^\d+\s+', '', word).strip()
    
    entry['word'] = word
    return entry

def main():
    # Restore from backup first to start with a clean state
    if os.path.exists('data.json.bak'):
        print("Restoring data.json from data.json.bak...")
        shutil.copyfile('data.json.bak', 'data.json')
    else:
        print("Error: data.json.bak does not exist!")
        return
        
    with open('data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    print(f"Loaded {len(data)} words.")
    
    cleaned_data = []
    changes = 0
    
    for entry in data:
        original_word = entry.get('word', '')
        original_pos = entry.get('pos', '')
        
        cleaned_entry = repair_entry(entry.copy())
        
        if original_word != cleaned_entry.get('word') or original_pos != cleaned_entry.get('pos'):
            changes += 1
            if changes <= 30:
                # Use a safe representation for console printing to avoid encoding issues
                word_rep = cleaned_entry.get('word').encode('ascii', 'replace').decode('ascii')
                raw_rep = entry.get('word_raw').encode('ascii', 'replace').decode('ascii')
                orig_rep = original_word.encode('ascii', 'replace').decode('ascii')
                print(f"Repaired: '{orig_rep}' (raw: '{raw_rep}') -> '{word_rep}' [{cleaned_entry.get('pos')}]")
                
        cleaned_data.append(cleaned_entry)
        
    print(f"\nTotal entries repaired: {changes}")
    
    with open('data.json', 'w', encoding='utf-8') as f:
        json.dump(cleaned_data, f, ensure_ascii=False, indent=2)
        
    print("Saved sanitized database to data.json")

if __name__ == '__main__':
    main()
