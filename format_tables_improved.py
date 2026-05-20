import json

with open('scratch_grammatik.json', 'r', encoding='utf-8') as f:
    rows = json.load(f)

html_output = ""
current_table = []
all_blocks = []

for row in rows:
    cleaned_row = [cell.strip().replace('\n', '<br>') for cell in row]
    
    # Remove trailing empties for cleaner processing
    while cleaned_row and cleaned_row[-1] == "":
        cleaned_row.pop()
        
    non_empty_cells = [c for c in cleaned_row if c != ""]
    
    if not non_empty_cells:
        if current_table:
            all_blocks.append({'type': 'table', 'rows': current_table})
            current_table = []
        continue
        
    # If the row has exactly 1 non-empty cell, we can treat it as a heading
    # EXCEPT if it's right in the middle of a table (e.g. "Hinweis: ...")
    # But actually, treating it as a heading and splitting the table is usually what we want for readability.
    if len(non_empty_cells) == 1:
        if current_table:
            all_blocks.append({'type': 'table', 'rows': current_table})
            current_table = []
        all_blocks.append({'type': 'heading', 'text': non_empty_cells[0]})
    else:
        # Strip leading empties only if the whole column is empty? No, just render as is.
        # But we can remove the first empty column if it exists in ALL rows, to save space.
        current_table.append(cleaned_row)

if current_table:
    all_blocks.append({'type': 'table', 'rows': current_table})

# Generate HTML
html_output = ""
for block in all_blocks:
    if block['type'] == 'heading':
        html_output += f"<h5 class='fw-bold text-primary mt-5 mb-3 border-bottom pb-2'>{block['text']}</h5>"
    elif block['type'] == 'table':
        # Remove first column if it's empty across all rows in this table
        if all(len(r) > 0 and r[0] == "" for r in block['rows']):
            for r in block['rows']:
                r.pop(0)
                
        html_output += "<div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'>"
        for i, row in enumerate(block['rows']):
            html_output += "<tr>"
            for cell in row:
                tag = "th" if i == 0 else "td"
                html_output += f"<{tag}>{cell}</{tag}>"
            html_output += "</tr>"
        html_output += "</table></div>"

html_output = html_output.replace('`', '\\`')

js_snippet = f"""
        {{
            id: 'g_extracted_tables',
            level: 'A1',
            title: `Extracted Grammar Tables`,
            icon: 'fa-solid fa-table',
            explanation: `<p>Extracted cheat sheets and grammar tables.</p>`,
            examples: `{html_output}`
        }}
"""

with open('extracted_grammar.js', 'w', encoding='utf-8') as f:
    f.write(js_snippet)
