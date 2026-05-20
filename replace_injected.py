import re

with open('extracted_grammar.js', 'r', encoding='utf-8') as f:
    new_snippet = f.read()

with open('js/grammar.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the start of the first object after let grammarData = [
start_idx = content.find("id: 'g_extracted_tables'")

if start_idx != -1:
    # go back to the opening brace
    start_brace = content.rfind('{', 0, start_idx)
    # find the next id to know where the first object ends
    next_idx = content.find("id: 'g_a1_01'")
    end_brace = content.rfind('},', start_idx, next_idx) + 1 # include the closing brace
    
    # replace everything from start_brace to end_brace
    new_content = content[:start_brace] + new_snippet.strip() + content[end_brace:]
    
    with open('js/grammar.js', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Replaced successfully!")
else:
    print("Could not find g_extracted_tables")
