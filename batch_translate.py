import json
from deep_translator import GoogleTranslator
import time

with open('data.json','r',encoding='utf-8') as f:
    data = json.load(f)

translator = GoogleTranslator(source='de', target='en')
empty = [i for i,d in enumerate(data) if not d.get('meanings') or len(d['meanings'])==0 or d['meanings'][0]=='']
print(f"Found {len(empty)} words with empty meanings. Translating in batches...")

BATCH = 50
done = 0
for start in range(0, len(empty), BATCH):
    batch_indices = empty[start:start+BATCH]
    words = [data[i].get('word_raw','') or data[i].get('word','') for i in batch_indices]
    try:
        results = translator.translate_batch(words)
        for j, idx in enumerate(batch_indices):
            if results[j]:
                data[idx]['meanings'] = [results[j].lower()]
        done += len(batch_indices)
        if done % 500 == 0:
            print(f"  Translated {done}/{len(empty)}...")
            with open('data.json','w',encoding='utf-8') as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
    except Exception as e:
        print(f"  Error at batch {start}: {e}")
        time.sleep(2)

with open('data.json','w',encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

remaining = sum(1 for d in data if not d.get('meanings') or len(d['meanings'])==0 or d['meanings'][0]=='')
print(f"Done! Translated {done} words. Remaining empty: {remaining}")
