import json
import re

with open('scratch_grammatik.json', 'r', encoding='utf-8') as f:
    rows = json.load(f)

# Build blocks like in format_tables_improved.py
all_blocks = []
current_table = []
for row in rows:
    cleaned_row = [cell.strip().replace('\n', '<br>') for cell in row]
    while cleaned_row and cleaned_row[-1] == "":
        cleaned_row.pop()
    non_empty_cells = [c for c in cleaned_row if c != ""]
    
    if not non_empty_cells:
        if current_table:
            all_blocks.append({'type': 'table', 'rows': current_table})
            current_table = []
        continue
        
    if len(non_empty_cells) == 1:
        if current_table:
            all_blocks.append({'type': 'table', 'rows': current_table})
            current_table = []
        all_blocks.append({'type': 'heading', 'text': non_empty_cells[0]})
    else:
        current_table.append(cleaned_row)

if current_table:
    all_blocks.append({'type': 'table', 'rows': current_table})

def get_table_html(heading_substring):
    html_output = ""
    found_heading = False
    for block in all_blocks:
        if block['type'] == 'heading' and heading_substring.lower() in block['text'].lower():
            found_heading = True
            html_output += f"<h6 class='fw-bold mt-4 mb-2'>{block['text']}</h6>"
            continue
        if found_heading and block['type'] == 'table':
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
            break # only get the first table following the heading
        elif found_heading and block['type'] == 'heading':
            break # stop if we hit another heading
    return html_output

def get_multiple_tables_html(heading_substrings):
    html_output = ""
    for sub in heading_substrings:
        html_output += get_table_html(sub)
    return html_output

# Generate the specific HTML snippets
html_personal_pronomen = get_multiple_tables_html(["Personal Pronomen", "Personal Pronomen Adjektiv Deklanation"])
html_bestimmtes_wort = get_table_html("Bestimmtes /<br>  Unbestimmtes Wort")
html_praepositionen = get_table_html("Präpostionen")
html_wechsel_verben = get_table_html("Wechsel Verben")
html_adjektivdeklanation = get_multiple_tables_html(["(mit bestimmten artikel der/die/das)", "(mit unbestimmten artikel ein/eine/ein)", "(ohne artikel)", "Examples of Adjektiv Deklanation"])
html_relativ = get_multiple_tables_html(["Relativpronomen", "Relativ Satz"])
html_n_deklination = get_multiple_tables_html(["N-Deklanation", "-<br>  Akkusative", "-<br>  Mensch", "-<br>  Plural auf", "Endungen"])
html_passiv = get_table_html("Passivsätze")

# Read current grammar.js
with open('js/grammar.js', 'r', encoding='utf-8') as f:
    js_content = f.read()

# Remove g_extracted_tables object entirely
js_content = re.sub(r'\{\s*id:\s*\'g_extracted_tables\'.*?\},', '', js_content, flags=re.DOTALL)

# Helpers to replace specific examples sections
def inject_into_topic(topic_id, html_snippet):
    global js_content
    # Find the topic object
    pattern = r"(id:\s*'" + topic_id + r"'.*?examples:\s*`)(.*?)`"
    def replacer(match):
        return match.group(1) + match.group(2) + html_snippet + '`'
    js_content = re.sub(pattern, replacer, js_content, flags=re.DOTALL)

def overwrite_topic(topic_id, html_snippet):
    global js_content
    # Find the topic object
    pattern = r"(id:\s*'" + topic_id + r"'.*?examples:\s*`).*?(`)"
    def replacer(match):
        return match.group(1) + html_snippet + match.group(2)
    js_content = re.sub(pattern, replacer, js_content, flags=re.DOTALL)

inject_into_topic('g_a1_08', html_personal_pronomen)
inject_into_topic('g_a1_07', html_bestimmtes_wort)
inject_into_topic('g_a1_10', html_praepositionen)
inject_into_topic('g_a2_06', html_wechsel_verben)
overwrite_topic('g_b1_06', html_adjektivdeklanation)
inject_into_topic('g_b1_03', html_relativ)
inject_into_topic('g_b1_07', html_n_deklination)
overwrite_topic('g_b2_03', html_passiv)

with open('js/grammar.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print("Merge completed!")
