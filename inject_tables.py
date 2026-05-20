with open('extracted_grammar.js', 'r', encoding='utf-8') as f:
    snippet = f.read()

with open('js/grammar.js', 'r', encoding='utf-8') as f:
    content = f.read()

# find where `let grammarData = [` starts
index = content.find('let grammarData = [')
if index != -1:
    insert_pos = index + len('let grammarData = [')
    new_content = content[:insert_pos] + '\n' + snippet + ',' + content[insert_pos:]
    with open('js/grammar.js', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Injected successfully!")
else:
    print("Could not find grammarData array")
