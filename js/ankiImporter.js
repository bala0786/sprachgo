/**
 * Anki and CSV/TSV Importer Module for SprachGo
 */

// Dynamically load JSZip and SQL.js libraries from CDN
async function loadLibraries() {
    return new Promise((resolve, reject) => {
        if (window.JSZip && window.initSqlJs) {
            resolve();
            return;
        }

        const loadScript = (src) => {
            return new Promise((res, rej) => {
                const s = document.createElement('script');
                s.src = src;
                s.onload = res;
                s.onerror = rej;
                document.head.appendChild(s);
            });
        };

        // Load JSZip first, then SQL.js
        Promise.all([
            window.JSZip ? Promise.resolve() : loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'),
            window.initSqlJs ? Promise.resolve() : loadScript('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js')
        ])
        .then(() => resolve())
        .catch(err => {
            console.error("Failed to load required import libraries:", err);
            reject(new Error("Could not load import libraries from CDN. Please check your internet connection."));
        });
    });
}

/**
 * Normalizes German word data (extracts articles, plurals if embedded in strings)
 */
export function normalizeWordData(rawWord, rawArticle = '', rawPlural = '') {
    let word = rawWord.trim();
    let article = rawArticle ? rawArticle.trim().toLowerCase() : null;
    let plural = rawPlural ? rawPlural.trim() : null;

    // Detect article prefix in word (e.g. "der Hund", "die Frau", "das Kind")
    const articleMatch = word.match(/^(der|die|das)\s+(.+)$/i);
    if (articleMatch) {
        article = articleMatch[1].toLowerCase();
        word = articleMatch[2].trim();
    }

    // Detect plural patterns (e.g., "Hund, -e" or "Frau, -en")
    const pluralMatch = word.match(/^([^,;\(\n]+)\s*[,;\(]+\s*(?:die\s+)?(-[a-zA-ZäöüÄÖÜß]+|[a-zA-ZäöüÄÖÜß]+)\)?$/);
    if (pluralMatch) {
        word = pluralMatch[1].trim();
        plural = pluralMatch[2].trim().replace(/[\(\)]/g, '');
    }

    return { word, article, plural };
}

/**
 * Parses plain text (CSV/TSV/Anki TXT export)
 */
export function parseTextData(text, filename = '') {
    let separator = '\t'; // Default to tab for Anki
    
    // Auto-detect separator from file type or headers
    if (filename.endsWith('.csv')) {
        separator = ',';
    }

    const lines = text.split(/\r?\n/);
    
    // Check if Anki custom separator metadata is defined
    const firstLine = lines[0] || '';
    if (firstLine.startsWith('#separator:')) {
        const sepType = firstLine.split(':')[1].trim();
        if (sepType === 'tab') separator = '\t';
        else if (sepType === 'comma') separator = ',';
        else if (sepType === 'semicolon') separator = ';';
        else if (sepType === 'space') separator = ' ';
    }

    const parsedRows = [];
    for (let line of lines) {
        line = line.trim();
        // Skip Anki comments / metadata
        if (!line || line.startsWith('#')) {
            continue;
        }

        // Parse line respecting quotes
        const fields = [];
        let currentField = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === separator && !inQuotes) {
                fields.push(cleanField(currentField));
                currentField = '';
            } else {
                currentField += char;
            }
        }
        fields.push(cleanField(currentField));
        
        if (fields.length > 0 && fields.some(f => f !== '')) {
            parsedRows.push(fields);
        }
    }
    return parsedRows;
}

function cleanField(field) {
    field = field.trim();
    // Strip surrounding quotes and double quotes escape
    if (field.startsWith('"') && field.endsWith('"')) {
        field = field.substring(1, field.length - 1);
    }
    return field.replace(/""/g, '"');
}

/**
 * Unzips and parses .apkg file returning note fields and tags
 */
export async function parseApkgData(arrayBuffer) {
    await loadLibraries();
    
    const zip = await window.JSZip.loadAsync(arrayBuffer);
    const dbFile = zip.file("collection.anki21") || zip.file("collection.anki2");
    
    if (!dbFile) {
        throw new Error("Invalid .apkg file: collection database not found inside package.");
    }
    
    const dbBytes = await dbFile.async("uint8array");
    
    // Initialize SQL.js
    const SQL = await window.initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });
    
    const db = new SQL.Database(dbBytes);
    
    // Extract notes
    const res = db.exec("SELECT flds, tags FROM notes");
    const parsedNotes = [];
    
    if (res && res.length > 0) {
        const values = res[0].values;
        for (const row of values) {
            const flds = row[0];
            const tags = row[1];
            // Anki fields are separated by U+001F (unit separator)
            const fieldsArray = flds.split('\x1f').map(f => {
                // Strip HTML tags from fields for clean text imports
                return f.replace(/<\/?[^>]+(>|$)/g, "").trim();
            });
            parsedNotes.push({
                fields: fieldsArray,
                tags: tags ? tags.trim().split(/\s+/) : []
            });
        }
    }
    
    db.close();
    return parsedNotes;
}
