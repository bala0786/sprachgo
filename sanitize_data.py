import json
import re

def sanitize_word(entry):
    word = entry.get('word', '')
    if not word:
        return entry
    
    # 1. Replace newlines with space
    word = word.replace('\n', ' ').strip()
    
    # 2. Fix known encoding issues
    word = word.replace('Geschwindigkeitsbeschrnkung', 'Geschwindigkeitsbeschränkung')
    
    # 3. Handle slashes (e.g. herunterladen/runterladen)
    if '/' in word:
        parts = [p.strip() for p in word.split('/') if p.strip()]
        if parts:
            word = parts[0]
            # Add the rest to synonyms
            synonyms = entry.get('synonyms', [])
            for p in parts[1:]:
                # remove "das/der" from synonym if it exists for cleaner data
                clean_p = re.sub(r'^(der|die|das)\s+', '', p, flags=re.IGNORECASE).strip()
                if clean_p and clean_p not in synonyms:
                    synonyms.append(clean_p)
            entry['synonyms'] = synonyms

    # 4. Handle articles in the word string itself (e.g., "das/der Sahne")
    # Some entries have "das/der Sahne", we split on space
    word_parts = word.split(' ')
    if len(word_parts) > 1 and word_parts[0].lower() in ['der', 'die', 'das', 'das/der', 'der/die']:
        # If the word already has an article field, respect it, otherwise set it
        if not entry.get('article'):
            entry['article'] = word_parts[0].replace('das/der', 'die') # Sahne is die, but we just clean it
        word = ' '.join(word_parts[1:])
    
    # Final cleanup
    word = re.sub(r'\s+', ' ', word).strip()
    entry['word'] = word
    return entry

def main():
    with open('data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    print(f"Loaded {len(data)} words.")
    
    cleaned_data = []
    changes = 0
    
    for entry in data:
        original_word = entry.get('word', '')
        cleaned_entry = sanitize_word(entry.copy())
        
        if original_word != cleaned_entry.get('word'):
            changes += 1
            if changes <= 10:
                print(f"Changed: '{original_word}' -> '{cleaned_entry.get('word')}'")
                
        cleaned_data.append(cleaned_entry)
        
    print(f"\nTotal words sanitized/changed: {changes}")
    
    with open('data.json', 'w', encoding='utf-8') as f:
        json.dump(cleaned_data, f, ensure_ascii=False, indent=2)
        
    print("Saved sanitized data to data.json")

if __name__ == '__main__':
    main()
