import sys
from html.parser import HTMLParser

class TableParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_td = False
        self.current_data = []
        self.rows = []
        self.row = []
    def handle_starttag(self, tag, attrs):
        if tag == 'tr':
            self.row = []
        elif tag == 'td':
            self.in_td = True
            self.current_data = []
        elif tag == 'br':
            if self.in_td:
                self.current_data.append('\n')
    def handle_endtag(self, tag):
        if tag == 'tr':
            if any(cell.strip() for cell in self.row):
                self.rows.append(self.row)
        elif tag == 'td':
            self.in_td = False
            self.row.append(''.join(self.current_data).strip())
    def handle_data(self, data):
        if self.in_td:
            self.current_data.append(data)

with open('scratch_grammatik.html', 'r', encoding='utf-8') as f:
    html = f.read()

parser = TableParser()
parser.feed(html)

import json
with open('scratch_grammatik.json', 'w', encoding='utf-8') as f:
    json.dump(parser.rows, f, indent=2, ensure_ascii=False)
