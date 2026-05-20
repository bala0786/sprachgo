import json

with open('scratch_grammatik.json', 'r', encoding='utf-8') as f:
    rows = json.load(f)

html_output = ""

current_table = []
all_tables = []

for row in rows:
    cleaned_row = [cell.strip().replace('\n', '<br>') for cell in row]
    
    # Check if row is completely empty
    if all(cell == "" for cell in cleaned_row):
        if current_table:
            all_tables.append(current_table)
            current_table = []
    else:
        current_table.append(cleaned_row)

if current_table:
    all_tables.append(current_table)

for table in all_tables:
    html_output += "<div class='table-responsive mt-4 mb-5 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'>"
    for i, row in enumerate(table):
        # Trim trailing empty cells to make the table compact
        while row and row[-1] == "":
            row.pop()
        
        if not row: continue
            
        html_output += "<tr>"
        for cell in row:
            tag = "th" if i == 0 else "td"
            html_output += f"<{tag}>{cell}</{tag}>"
        html_output += "</tr>"
    html_output += "</table></div>"

import re
# Escape backticks for javascript template literal
html_output = html_output.replace('`', '\\`')

# Generate the JS snippet to add this to the grammar data
js_snippet = f"""
        {{
            id: 'g_extracted_tables',
            level: 'A1',
            title: `Extracted Grammar Tables`,
            icon: 'fa-solid fa-table',
            explanation: `<p>Extracted cheat sheets and grammar tables.</p>`,
            examples: `{html_output}`
        }},
"""

with open('extracted_grammar.js', 'w', encoding='utf-8') as f:
    f.write(js_snippet)
