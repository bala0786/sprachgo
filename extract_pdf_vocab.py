"""
PDF Vocabulary Extractor for DeutschMeister
Extracts German words from both PDFs and merges into data.json

Aspekte Neu B2 format:
  One German word per line, sometimes with article (der/die/das),
  plural form after comma, and optional context in parentheses.
  No English meaning on the same line.

Arwen Schnack format: Image-based (scanned) — skipped.
"""
import fitz  # PyMuPDF
import json
import re
import os
import sys

# Force UTF-8 output on Windows
sys.stdout.reconfigure(encoding='utf-8')

PDF1 = "arwen-schnack-deutsch-intensiv-wortschatz-b2-2020_compress.pdf"
PDF2 = "aspekte-neu-b2-lb-kapitelwortschatz (1).pdf"

ARTICLES = {"der", "die", "das"}

# Chapter headings to skip
SKIP_PATTERNS = re.compile(
    r'^(Kapitel|Modul|Seite|Auftakt|Lernziele|Kapitelwortschatz|Aspekte|'
    r'AB Seite|\d+[a-z]?|[A-Z]{2,})\b',
    re.IGNORECASE
)


def extract_text_from_pdf(path):
    """Extract all text from a PDF using PyMuPDF."""
    print(f"\n[PDF] Reading: {path}")
    doc = fitz.open(path)
    print(f"   Pages: {len(doc)}")
    all_text = []
    for page_num in range(len(doc)):
        page = doc[page_num]
        text = page.get_text("text")
        if text.strip():
            all_text.append(text)
    doc.close()
    combined = "\n".join(all_text)
    print(f"   Extracted: {len(combined)} characters")
    return combined


def classify_word(word_raw):
    """Determine POS from the raw word string."""
    word_lower = word_raw.lower().strip()
    if re.match(r'^(der|die|das)\s+', word_lower):
        return "Noun"
    if word_lower.endswith(('en', 'ern', 'eln', 'ieren')):
        return "Verb"
    if word_lower.endswith(('lich', 'ig', 'isch', 'sam', 'haft', 'los', 'voll')):
        return "Adjective"
    return "Noun"  # default for titled words


def extract_words_from_aspekte(text):
    """
    Parse Aspekte Neu B2 Kapitelwortschatz.

    Format examples (one word per line, no English):
      die Vorstellung, -en (Meine Vorstellung von Heimat ist .)
      der Arbeitsvertag, "-e
      auflösen (eine Wohnung auflösen)
      abenteuerlich
      leichtfallen, fiel leicht, ist leichtgefallen
    """
    words = []
    lines = text.split('\n')

    # Noun: starts with article
    noun_pat = re.compile(
        r'^(der|die|das)\s+([A-ZÄÖÜa-zäöüß][A-Za-zÄÖÜäöüß\-/]+)'
        r'(?:,\s*([\-\"\w]+))?'          # optional plural
        r'(?:\s*\([^)]+\))?'              # optional context
        r'\s*$',
        re.UNICODE
    )

    # Noun compound (e.g. "der/die Nachmieter/in, -/-nen")
    noun_compound = re.compile(
        r'^(der|die|das)[/\w]*\s+([A-ZÄÖÜa-zäöüß][\w\-/äöüÄÖÜß]+)',
        re.UNICODE
    )

    # Verb: starts lowercase, ends with verb suffix, may have conjugation in parens
    verb_pat = re.compile(
        r'^([a-zäöüß][a-zäöüß\|]+(?:en|ern|eln|ieren))'
        r'(?:,\s*[^,]+,\s*[^\s]+)?'      # optional conj. (prät, partizip)
        r'(?:\s*\([^)]+\))?'              # optional example in parens
        r'\s*$',
        re.UNICODE
    )

    # Adjective / adverb: starts lowercase, no verb ending
    adj_pat = re.compile(
        r'^([a-zäöüß][a-zäöüßA-ZÄÖÜ\-]+)'
        r'(?:\s*\([^)]+\))?'
        r'\s*$',
        re.UNICODE
    )

    for raw_line in lines:
        line = raw_line.strip()
        if not line or len(line) < 3:
            continue
        # Skip chapter/section headings and page markers
        if SKIP_PATTERNS.match(line):
            continue
        # Skip pure numbers
        if re.match(r'^\d+[a-z]?\s*$', line):
            continue
        # Skip lines that are too long (probably sentences)
        if len(line) > 100:
            continue

        m = noun_pat.match(line)
        if m:
            article, word, plural = m.groups()
            plural = plural or ""
            if plural.startswith('"'):
                plural = plural[1:]  # remove leading quote from umlauted plurals
            words.append({
                "word": word,
                "article": article,
                "word_raw": f"{article} {word}",
                "pos": "Noun",
                "meanings": [],
                "level": "B2",
                "plural": plural,
                "synonyms": [],
                "examples": [],
                "tags": ["B2", "Noun", "Aspekte"]
            })
            continue

        m = noun_compound.match(line)
        if m:
            article_raw, word = m.groups()
            article = article_raw.split('/')[0]
            words.append({
                "word": word,
                "article": article,
                "word_raw": f"{article} {word}",
                "pos": "Noun",
                "meanings": [],
                "level": "B2",
                "plural": "",
                "synonyms": [],
                "examples": [],
                "tags": ["B2", "Noun", "Aspekte"]
            })
            continue

        m = verb_pat.match(line)
        if m:
            word = m.group(1).replace("|", "")
            words.append({
                "word": word,
                "article": "",
                "word_raw": word,
                "pos": "Verb",
                "meanings": [],
                "level": "B2",
                "plural": "",
                "synonyms": [],
                "examples": [],
                "tags": ["B2", "Verb", "Aspekte"]
            })
            continue

        m = adj_pat.match(line)
        if m:
            word = m.group(1)
            # Skip if it looks like a heading
            if word[0].isupper() and len(word) < 4:
                continue
            pos = ("Adjective" if word.endswith(
                ('lich', 'ig', 'isch', 'sam', 'haft', 'los', 'voll'))
                   else "Adverb" if word.endswith('weise')
                   else "Adjective")
            words.append({
                "word": word,
                "article": "",
                "word_raw": word,
                "pos": pos,
                "meanings": [],
                "level": "B2",
                "plural": "",
                "synonyms": [],
                "examples": [],
                "tags": ["B2", pos, "Aspekte"]
            })

    print(f"   Parsed {len(words)} words from Aspekte PDF")
    return words


def deduplicate_words(words):
    """Remove duplicates based on word_raw (case-insensitive)."""
    seen = set()
    unique = []
    for w in words:
        key = w["word_raw"].lower().strip()
        if key not in seen and len(key) > 1:
            seen.add(key)
            unique.append(w)
    return unique


def merge_with_existing(new_words, data_path="data.json"):
    """Merge new words with existing data.json."""
    print(f"\n[MERGE] Loading existing data.json...")
    with open(data_path, 'r', encoding='utf-8') as f:
        existing = json.load(f)

    existing_keys = {item.get("word_raw", "").lower() for item in existing}

    # Only add genuinely new words
    added = []
    for word in new_words:
        key = word["word_raw"].lower().strip()
        if key and key not in existing_keys:
            word["id"] = f"pdf_b2_{len(existing) + len(added) + 1}"
            added.append(word)

    print(f"   Existing words: {len(existing)}")
    print(f"   New unique words to add: {len(added)}")

    merged = existing + added

    with open(data_path, 'w', encoding='utf-8') as f:
        json.dump(merged, f, ensure_ascii=False, indent=2)

    print(f"   [OK] Saved {len(merged)} total words to data.json")
    return added


def save_preview(words, filename="extracted_pdf_words.json"):
    """Save a preview of extracted words for inspection."""
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(words[:200], f, ensure_ascii=False, indent=2)
    print(f"\n[PREVIEW] Saved to {filename} (first 200 words)")


def main():
    print("=" * 60)
    print("  DeutschMeister PDF Vocabulary Extractor")
    print("=" * 60)

    all_new_words = []

    # Extract from Aspekte Neu B2 (text-based)
    if os.path.exists(PDF2):
        text2 = extract_text_from_pdf(PDF2)
        words2 = extract_words_from_aspekte(text2)
        all_new_words.extend(words2)
        with open("aspekte_raw.txt", "w", encoding="utf-8") as f:
            f.write(text2[:10000])
        print("   Raw text preview saved to aspekte_raw.txt")
    else:
        print(f"[ERROR] Not found: {PDF2}")

    # Extract from Arwen Schnack B2 (image-based — skip)
    if os.path.exists(PDF1):
        text1 = extract_text_from_pdf(PDF1)
        if len(text1.strip()) < 100:
            print("   [WARN] Arwen PDF is image-based (scanned) -- skipping word extraction.")
        else:
            print("   [INFO] Arwen PDF has text -- attempting extraction...")
        with open("arwen_raw.txt", "w", encoding="utf-8") as f:
            f.write(text1[:5000])
        print("   Raw text preview saved to arwen_raw.txt")
    else:
        print(f"[ERROR] Not found: {PDF1}")

    # Deduplicate
    all_new_words = deduplicate_words(all_new_words)
    print(f"\n[TOTAL] Unique new words extracted: {len(all_new_words)}")

    # Save preview
    save_preview(all_new_words)

    # Auto-merge
    print("\n" + "=" * 60)
    print(f"Auto-merging {len(all_new_words)} new words into data.json...")
    added = merge_with_existing(all_new_words)
    print(f"\n[DONE] Added {len(added)} new B2 words to the platform.")


if __name__ == "__main__":
    main()
