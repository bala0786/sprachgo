"""
Targeted Aspekte Neu B2 Kapitelwortschatz Extractor
Format: article word, plural_suffix (optional example)
Words without translations - we'll add the word itself as a placeholder meaning.
Uses spaCy for POS tagging.
"""
import fitz
import json
import re
import spacy

PDF = "aspekte-neu-b2-lb-kapitelwortschatz (1).pdf"
OUT_FILE = "extracted_pdf_words.json"

# Load German spaCy model
print("Loading spaCy German model...")
try:
    nlp = spacy.load("de_core_news_sm")
    USE_SPACY = True
    print("  ✅ spaCy loaded")
except Exception as e:
    USE_SPACY = False
    print(f"  ⚠️  spaCy not available: {e}. POS will be inferred from article.")


def extract_full_text(pdf_path):
    doc = fitz.open(pdf_path)
    pages_text = []
    for page in doc:
        pages_text.append(page.get_text("text"))
    doc.close()
    return "\n".join(pages_text)


def infer_pos_from_article(article):
    if article:
        return "Noun"
    return "Unknown"


def spacy_pos(word):
    if not USE_SPACY:
        return None
    doc = nlp(word)
    for token in doc:
        if token.pos_ in ("NOUN", "VERB", "ADJ", "ADV"):
            map_ = {"NOUN": "Noun", "VERB": "Verb", "ADJ": "Adjective", "ADV": "Adverb"}
            return map_.get(token.pos_, "Unknown")
    return None


def parse_aspekte_text(text):
    """Parse Aspekte Neu B2 word list."""
    words = []
    lines = text.split("\n")

    # Patterns
    # Noun: article word, plural  OR  article word (Sg.) OR article word, "-e
    noun_re = re.compile(
        r'^(?:[\d]+[a-z]?\s+)?(der|die|das)\s+([A-ZÄÖÜ][a-zäöüß\-]+(?:\s[a-zäöüß]+)?)'
        r'(?:,\s*([\"\-]?[\-a-zäöüß]+))?\s*(?:\([^)]+\))?'
    )
    # Verb: lowercase word, optionally followed by (context)
    verb_re = re.compile(
        r'^(?:[\d]+[a-z]?\s+)?([a-zäöüß][a-zäöüß\|\-]+(?:en|ern|eln))'
        r'(?:\s*\([^)]+\))?$'
    )
    # Adjective/Adverb: simple lowercase word
    adj_re = re.compile(
        r'^(?:[\d]+[a-z]?\s+)?([a-zäöüß][a-zäöüß\-]{2,}(?:isch|ig|lich|los|bar|haft|sam|voll)?)$'
    )

    seen = set()

    for line in lines:
        line = line.strip()
        if not line or len(line) < 3:
            continue
        # Skip page numbers, headings, chapter markers
        if re.match(r'^\d+$', line):
            continue
        if re.match(r'^(Kapitel|Modul|Auftakt|Seite|Aspekte|Kapitelwortschatz)', line):
            continue
        if line.isupper():
            continue

        # Try noun
        m = noun_re.match(line)
        if m:
            article, word, plural_suffix = m.group(1), m.group(2).strip(), m.group(3)
            key = f"{article} {word}".lower()
            if key in seen:
                continue
            seen.add(key)
            plural = ""
            if plural_suffix:
                plural_suffix = plural_suffix.lstrip('"')
                if plural_suffix == "-":
                    plural = word  # no change plural
                elif plural_suffix.startswith("-"):
                    plural = word + plural_suffix[1:]
                else:
                    plural = word + plural_suffix
            pos = "Noun"
            words.append({
                "word": word,
                "article": article,
                "word_raw": f"{article} {word}",
                "pos": pos,
                "meanings": [f"[B2 Word] {word}"],
                "plural": plural,
                "synonyms": [],
                "examples": [],
                "level": "B2",
                "tags": ["B2", "Noun", "Aspekte"]
            })
            continue

        # Try verb
        m = verb_re.match(line)
        if m:
            word = m.group(1).replace("|", "")
            key = word.lower()
            if key in seen:
                continue
            seen.add(key)
            pos = spacy_pos(word) or "Verb"
            words.append({
                "word": word,
                "article": "",
                "word_raw": word,
                "pos": pos,
                "meanings": [f"[B2 Verb] {word}"],
                "plural": "",
                "synonyms": [],
                "examples": [],
                "level": "B2",
                "tags": ["B2", pos, "Aspekte"]
            })
            continue

        # Try adjective
        m = adj_re.match(line)
        if m:
            word = m.group(1)
            key = word.lower()
            if key in seen:
                continue
            seen.add(key)
            pos = spacy_pos(word) or "Adjective"
            words.append({
                "word": word,
                "article": "",
                "word_raw": word,
                "pos": pos,
                "meanings": [f"[B2 Adj] {word}"],
                "plural": "",
                "synonyms": [],
                "examples": [],
                "level": "B2",
                "tags": ["B2", pos, "Aspekte"]
            })

    return words


def merge_into_data(new_words, data_path="data.json"):
    print(f"\nLoading {data_path}...")
    with open(data_path, "r", encoding="utf-8") as f:
        existing = json.load(f)

    existing_keys = {
        item.get("word_raw", item.get("word", "")).lower().strip()
        for item in existing
    }
    
    added = []
    for i, word in enumerate(new_words):
        key = word["word_raw"].lower().strip()
        if key and key not in existing_keys:
            word["id"] = f"aspekte_b2_{i+1:04d}"
            added.append(word)
            existing_keys.add(key)

    print(f"  Existing: {len(existing)} words")
    print(f"  New unique: {len(added)} words")
    
    merged = existing + added
    with open(data_path, "w", encoding="utf-8") as f:
        json.dump(merged, f, ensure_ascii=False)  # compact for speed

    print(f"  ✅ Saved {len(merged)} total words")
    return added


def main():
    print("=" * 55)
    print("  Aspekte Neu B2 Extractor for DeutschMeister")
    print("=" * 55)

    text = extract_full_text(PDF)
    print(f"\nTotal text length: {len(text)} characters")

    words = parse_aspekte_text(text)
    print(f"Extracted {len(words)} words")

    # Show distribution
    pos_counts = {}
    for w in words:
        pos_counts[w["pos"]] = pos_counts.get(w["pos"], 0) + 1
    print("POS breakdown:", pos_counts)

    # Save preview
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        json.dump(words, f, ensure_ascii=False, indent=2)
    print(f"\nPreview saved: {OUT_FILE}")
    print("\nFirst 10 extracted words:")
    for w in words[:10]:
        print(f"  [{w['pos']}] {w['word_raw']} | plural: {w['plural']}")

    print("\n" + "=" * 55)
    ans = input(f"Merge {len(words)} words into data.json? (yes/no): ").strip().lower()
    if ans == "yes":
        added = merge_into_data(words)
        print(f"\n🎉 Added {len(added)} new B2 words!")
    else:
        print("Skipped. Review extracted_pdf_words.json first.")


if __name__ == "__main__":
    main()
