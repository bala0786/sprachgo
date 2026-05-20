import { speakGerman } from './audio.js';
import { parseTextData, parseApkgData, normalizeWordData } from './ankiImporter.js';

export function initVocabulary(initialData, intelligence) {
    function deduplicateVocabulary(data) {
        function sanitizeRawWord(entry) {
            const word_raw = entry.word_raw || '';
            let word = entry.word || '';
            
            // Clean leading bullets
            const clean_raw = word_raw.replace(/^\u2022\s*/, '').trim();
            
            // 1. Repair separable verbs: e.g. "an/spornen" -> "anspornen"
            const match_sep = clean_raw.match(/^([a-zA-ZäöüßÄÖÜ]+)\/([a-zA-ZäöüßÄÖÜ]+)$/);
            if (match_sep) {
                const prefix = match_sep[1];
                const stem = match_sep[2];
                const prefixes = new Set(['an', 'auf', 'aus', 'ein', 'los', 'mit', 'um', 'vor', 'zu', 'ab', 'bei', 'durch', 'her', 'hin', 'nach', 'über', 'unter', 'weg', 'fort', 'heran', 'herauf', 'heraus', 'herunter', 'hinauf', 'hinaus', 'hinunter']);
                const lowerStem = stem.toLowerCase();
                if (prefixes.has(prefix.toLowerCase()) && (lowerStem.endsWith('en') || lowerStem.endsWith('ern') || lowerStem.endsWith('eln') || lowerStem.endsWith('e'))) {
                    entry.word = prefix + stem;
                    entry.pos = 'Verb';
                    return entry;
                }
            }
            
            // Handle parenthetical parts, e.g. "auf/schieben (er schob auf...)"
            const match_sep_paren = clean_raw.match(/^([a-zA-ZäöüßÄÖÜ]+)\/([a-zA-ZäöüßÄÖÜ]+)\s+(\(.*\))$/);
            if (match_sep_paren) {
                const prefix = match_sep_paren[1];
                const stem = match_sep_paren[2];
                const prefixes = new Set(['an', 'auf', 'aus', 'ein', 'los', 'mit', 'um', 'vor', 'zu', 'ab', 'bei', 'durch', 'her', 'hin', 'nach', 'über', 'unter', 'weg', 'fort', 'heran', 'herauf', 'heraus', 'herunter', 'hinauf', 'hinaus', 'hinunter']);
                const lowerStem = stem.toLowerCase();
                if (prefixes.has(prefix.toLowerCase()) && (lowerStem.endsWith('en') || lowerStem.endsWith('ern') || lowerStem.endsWith('eln') || lowerStem.endsWith('e'))) {
                    entry.word = prefix + stem;
                    entry.pos = 'Verb';
                    return entry;
                }
            }
            
            // 2. Repair prepositional phrases that got truncated to a short word
            if (word.length <= 5 && clean_raw.includes('/') && clean_raw.includes(' ')) {
                const lowerRaw = clean_raw.toLowerCase();
                const isNounPhrase = lowerRaw.startsWith('der ') || lowerRaw.startsWith('die ') || lowerRaw.startsWith('das ') || lowerRaw.startsWith('ein ') || lowerRaw.startsWith('eine ');
                const isTable = clean_raw.startsWith('|');
                if (!isNounPhrase && !isTable) {
                    entry.word = clean_raw;
                    return entry;
                }
            }
            
            // 3. Clean any entry that starts with a bullet in 'word'
            if (word.startsWith('•')) {
                word = word.replace(/^\u2022\s*/, '').trim();
            }
            
            // 4. Clean leading numbers
            word = word.replace(/^\d+\s+(der|die|das|den|dem)\s+/i, '').trim();
            word = word.replace(/^\d+\s+/, '').trim();
            
            entry.word = word;
            return entry;
        }

        const merged = new Map();
        
        data.forEach(item => {
            if (!item || !item.word) return;
            
            // Run on-the-fly sanitization
            item = sanitizeRawWord(item);
            
            // Clean word: remove bullet, trailing plural notes, and any inline articles
            const cleanWord = item.word
                .replace(/^\u2022\s*/, '')
                .replace(/,\s*-[a-zA-ZäöüßÄÖÜ]*/, '')
                .replace(/^(das|die|der)\s+/i, '')
                .trim();
                
            const key = cleanWord.toLowerCase();
            
            // Guess article if not specified but present in raw word
            let art = item.article || '';
            if (!art) {
                const match = item.word.match(/^\u2022?\s*(das|die|der)\s+/i);
                if (match) {
                    art = match[1].toLowerCase();
                }
            }

            if (merged.has(key)) {
                const existing = merged.get(key);
                
                // Merge article
                if (!existing.article && art) {
                    existing.article = art;
                }
                
                // Merge meanings (unique)
                existing.meanings = Array.from(new Set([...existing.meanings, ...(item.meanings || [])]));
                
                // Merge synonyms (unique)
                existing.synonyms = Array.from(new Set([...existing.synonyms, ...(item.synonyms || [])]));
                
                // Merge examples (unique)
                existing.examples = Array.from(new Set([...existing.examples, ...(item.examples || [])]));
                
                // Merge tags (unique)
                existing.tags = Array.from(new Set([...existing.tags, ...(item.tags || [])]));
                
                // If the item had a proper POS, prefer it
                if ((!existing.pos || existing.pos === 'Unknown' || existing.pos === 'Other') && item.pos && item.pos !== 'Unknown') {
                    existing.pos = item.pos;
                }
            } else {
                merged.set(key, {
                    ...item,
                    word: cleanWord,
                    word_raw: art ? `${art} ${cleanWord}` : cleanWord,
                    article: art,
                    meanings: [...(item.meanings || [])],
                    synonyms: [...(item.synonyms || [])],
                    examples: [...(item.examples || [])],
                    tags: [...(item.tags || [])]
                });
            }
        });
        
        return Array.from(merged.values());
    }

    const fullData = deduplicateVocabulary(initialData);

    let currentData = fullData.filter(item => {
        return item.word.trim().split(/\s+/).length <= 2;
    });
    let baseVocabularyCount = currentData.length;
    let currentPage = 1;
    const itemsPerPage = 20;
    
    const vocabListEl = document.getElementById('vocabList');
    const resultsCountEl = document.getElementById('resultsCount');
    const paginationEl = document.getElementById('vocabPagination');
    const wordModal = new bootstrap.Modal(document.getElementById('wordModal'));
    
    // Filters
    const searchInput = document.getElementById('searchInput');
    const levelFilter = document.getElementById('levelFilter');
    const posFilter = document.getElementById('posFilter');
    const savedOnlyFilter = document.getElementById('savedOnlyFilter');

    let currentView = 'table'; // default to table view
    const BOOKMARK_KEY = 'deutschmeister_vocab_bookmark';
    const rowHeight = 55;

    function renderPage(page) {
        if (currentView === 'cards') {
            document.getElementById('vocabList').classList.remove('d-none');
            document.getElementById('vocabPaginationContainer').classList.remove('d-none');
            document.getElementById('vocabTableContainer').classList.add('d-none');
            renderCards(page);
        } else {
            document.getElementById('vocabList').classList.add('d-none');
            document.getElementById('vocabPaginationContainer').classList.add('d-none');
            document.getElementById('vocabTableContainer').classList.remove('d-none');
            renderTableVirtual();
        }
    }

    function renderCards(page) {
        vocabListEl.innerHTML = '';
        
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageData = currentData.slice(start, end);
        
        if (pageData.length === 0) {
            vocabListEl.innerHTML = '<div class="col-12 text-center text-muted my-5">No words found matching your criteria.</div>';
            paginationEl.innerHTML = '';
            resultsCountEl.innerText = 0;
            return;
        }

        pageData.forEach(item => {
            const articleClass = item.article ? `vocab-article-${item.article}` : '';
            const articleTextClass = item.article ? `art-text-${item.article}` : '';
            const isSaved = intelligence.isWordSaved(item.id);
            const savedClass = isSaved ? 'fa-solid text-warning' : 'fa-regular text-muted';
            
            let meaningText = item.meanings.join(', ');
            
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';
            card.innerHTML = `
                <div class="card vocab-card shadow-sm border-0 ${articleClass}">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div>
                                <span class="badge bg-secondary mb-1">${item.level}</span>
                                <span class="badge bg-light text-dark border mb-1">${item.pos}</span>
                            </div>
                        <div class="d-flex gap-2">
                                <button class="btn btn-sm bookmark-icon ${intelligence.getBookmark && intelligence.getBookmark() === item.id ? 'btn-warning' : 'btn-outline-secondary'}" data-id="${item.id}" style="font-size:0.72rem; padding:2px 7px;" title="Set as Bookmark">
                                    <i class="fa-${intelligence.getBookmark && intelligence.getBookmark() === item.id ? 'solid' : 'regular'} fa-bookmark me-1"></i>${intelligence.getBookmark && intelligence.getBookmark() === item.id ? 'Bookmarked' : 'Bookmark'}
                                </button>
                                <i class="${savedClass} fs-5 save-icon" data-id="${item.id}" style="cursor: pointer;" title="Save for later"></i>
                            </div>
                        </div>
                        <h4 class="word-main mb-1 notranslate" translate="no">
                            ${item.article ? `<span class="word-article-text ${articleTextClass}">${item.article}</span> ` : ''}
                            ${item.word}
                            ${item.plural ? `<span class="text-muted fs-6">, ${item.plural}</span>` : ''}
                        </h4>
                        <p class="text-muted text-truncate-2 mb-3 mt-2 flex-grow-1">${meaningText}</p>
                        <div class="d-flex justify-content-between align-items-center mt-auto border-top pt-2">
                            <button class="btn btn-sm btn-outline-primary rounded-pill view-btn" data-id="${item.id}">View Details</button>
                            <i class="fa-solid fa-volume-high speaker-icon fs-5" data-word="${item.word_raw}"></i>
                        </div>
                    </div>
                </div>
            `;
            vocabListEl.appendChild(card);
        });

        resultsCountEl.innerText = currentData.length;
        renderPagination(page, Math.ceil(currentData.length / itemsPerPage));
        
        // Add Event Listeners to rendered cards
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                showWordDetails(id);
            });
        });
        
        document.querySelectorAll('.speaker-icon').forEach(icon => {
            icon.addEventListener('click', (e) => {
                const word = e.target.getAttribute('data-word');
                speakGerman(word);
            });
        });
        
        document.querySelectorAll('.save-icon').forEach(icon => {
            icon.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const isNowSaved = intelligence.toggleSaveWord(id);
                e.target.className = isNowSaved ? 'fa-solid text-warning fs-5 save-icon' : 'fa-regular text-muted fs-5 save-icon';
                document.getElementById('savedWordsCount').innerText = intelligence.getSavedCount().toLocaleString();
            });
        });

        document.querySelectorAll('.bookmark-icon').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const b = e.currentTarget;
                const id = b.getAttribute('data-id');
                localStorage.setItem(BOOKMARK_KEY, id);
                // Reset all
                document.querySelectorAll('.bookmark-icon').forEach(x => {
                    if (x.tagName === 'BUTTON') {
                        x.classList.remove('btn-warning');
                        x.classList.add('btn-outline-secondary');
                        const ic = x.querySelector('i');
                        if (ic) ic.className = 'fa-regular fa-bookmark me-1';
                        if (x.childNodes[x.childNodes.length - 1]) x.childNodes[x.childNodes.length - 1].textContent = 'Bookmark';
                    } else {
                        x.classList.replace('fa-solid', 'fa-regular');
                    }
                });
                // Activate clicked
                if (b.tagName === 'BUTTON') {
                    b.classList.remove('btn-outline-secondary');
                    b.classList.add('btn-warning');
                    const ic = b.querySelector('i');
                    if (ic) ic.className = 'fa-solid fa-bookmark me-1';
                    if (b.childNodes[b.childNodes.length - 1]) b.childNodes[b.childNodes.length - 1].textContent = 'Bookmarked';
                } else {
                    b.classList.replace('fa-regular', 'fa-solid');
                }
                showToast('Bookmark set! Click the Bookmark button in the toolbar to jump here.');
            });
        });
    }

    function renderPagination(currentPage, totalPages) {
        paginationEl.innerHTML = '';
        if (totalPages <= 1) return;

        // Max 5 buttons
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, currentPage + 2);
        
        if (startPage === 1) endPage = Math.min(5, totalPages);
        if (endPage === totalPages) startPage = Math.max(1, totalPages - 4);

        // Prev
        paginationEl.innerHTML += `
            <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
            </li>
        `;
        
        for (let i = startPage; i <= endPage; i++) {
            paginationEl.innerHTML += `
                <li class="page-item ${i === currentPage ? 'active' : ''}">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>
            `;
        }

        // Next
        paginationEl.innerHTML += `
            <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
                <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
            </li>
        `;
        
        // Add listeners
        paginationEl.querySelectorAll('.page-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = parseInt(e.target.getAttribute('data-page'));
                if (page && page !== currentPage && page >= 1 && page <= totalPages) {
                    renderPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    }

    // --- VIRTUAL SCROLLING TABLE IMPLEMENTATION ---
    const tableContainer = document.getElementById('vocabScrollBody');
    const virtualScroller = document.getElementById('virtualScroller');
    const tableBody = document.getElementById('vocabTableBody');
    let scrollTicking = false;

    function renderTableVirtual() {
        const totalItems = currentData.length;
        if (totalItems === 0) {
            virtualScroller.style.height = '100px';
            tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No words found matching your criteria.</td></tr>';
            resultsCountEl.innerText = 0;
            return;
        }

        virtualScroller.style.height = `${totalItems * rowHeight}px`;
        resultsCountEl.innerText = totalItems;
        updateVisibleTableRows();
    }

    function updateVisibleTableRows() {
        if (currentView !== 'table' || currentData.length === 0) return;

        const scrollTop = tableContainer.scrollTop;
        const containerHeight = tableContainer.clientHeight;
        
        // Calculate visible indices with some buffer
        const buffer = 10;
        let startIndex = Math.floor(scrollTop / rowHeight) - buffer;
        if (startIndex < 0) startIndex = 0;
        
        let endIndex = Math.ceil((scrollTop + containerHeight) / rowHeight) + buffer;
        if (endIndex > currentData.length) endIndex = currentData.length;

        // Position the tbody so it stays in view
        const offsetY = startIndex * rowHeight;
        tableBody.style.transform = `translateY(${offsetY}px)`;

        // Render rows
        let html = '';
        for (let i = startIndex; i < endIndex; i++) {
            const item = currentData[i];
            const isSaved = intelligence.isWordSaved(item.id);
            const savedClass = isSaved ? 'fa-solid text-warning' : 'fa-regular text-muted';
            const articleClass = item.article ? `art-text-${item.article} fw-bold` : '';
            const synonymsText = item.synonyms && item.synonyms.length > 0 ? item.synonyms.join(', ') : '-';
            const meaningsText = item.meanings && item.meanings.length > 0 ? item.meanings.join(', ') : '-';
            const currentBookmarkId = localStorage.getItem(BOOKMARK_KEY);
            const isBookmarked = (currentBookmarkId === item.id);
            
            html += `
                <tr style="height: ${rowHeight}px;" data-id="${item.id}">
                    <td class="align-middle" style="width: 8%;"><span class="badge bg-secondary">${item.level}</span></td>
                    <td class="align-middle notranslate" translate="no" style="width: 25%;">
                        <a href="#" class="view-btn text-decoration-none fw-semibold text-primary" data-id="${item.id}">
                            <span class="${articleClass}">${item.article ? item.article + ' ' : ''}</span>${item.word}
                        </a>
                        ${item.plural ? `<span class="text-muted small">, ${item.plural}</span>` : ''}
                    </td>
                    <td class="align-middle" style="width: 11%;"><span class="badge bg-light text-dark border">${item.pos || 'Unknown'}</span></td>
                    <td class="align-middle text-truncate" style="width: 38%;">${meaningsText}</td>
                    <td class="align-middle text-truncate" style="width: 12%;">${synonymsText}</td>
                    <td class="align-middle text-nowrap" style="width: 6%;">
                        <button class="btn btn-sm bookmark-icon me-1 ${isBookmarked ? 'btn-warning text-dark' : 'btn-outline-secondary'}" data-id="${item.id}" title="${isBookmarked ? 'Bookmarked' : 'Bookmark'}" style="padding:4px 8px;">
                            <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i>
                        </button>
                        <i class="${savedClass} fa-star save-icon me-2" data-id="${item.id}" style="cursor: pointer;" title="Save for later"></i>
                    </td>
                </tr>
            `;
        }
        tableBody.innerHTML = html;

        // Re-attach listeners
        tableBody.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = e.currentTarget.getAttribute('data-id');
                showWordDetails(id);
            });
        });
        
        tableBody.querySelectorAll('.save-icon').forEach(icon => {
            icon.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const isNowSaved = intelligence.toggleSaveWord(id);
                e.currentTarget.className = isNowSaved ? 'fa-solid text-warning save-icon me-2' : 'fa-regular text-muted save-icon me-2';
                document.getElementById('savedWordsCount').innerText = intelligence.getSavedCount().toLocaleString();
            });
        });

        tableBody.querySelectorAll('.bookmark-icon').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const b = e.currentTarget;
                const id = b.getAttribute('data-id');
                localStorage.setItem(BOOKMARK_KEY, id);
                // Reset all visible bookmark buttons
                tableBody.querySelectorAll('.bookmark-icon').forEach(x => {
                    x.classList.remove('btn-warning', 'text-dark');
                    x.classList.add('btn-outline-secondary');
                    x.title = 'Bookmark';
                    const ic = x.querySelector('i');
                    if (ic) ic.className = 'fa-regular fa-bookmark';
                });
                // Activate clicked button
                b.classList.remove('btn-outline-secondary');
                b.classList.add('btn-warning', 'text-dark');
                b.title = 'Bookmarked';
                const ic = b.querySelector('i');
                if (ic) ic.className = 'fa-solid fa-bookmark';
                showToast('Bookmark set! Click the Bookmark button in the toolbar to jump here.');
            });
        });
    }

    tableContainer.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                updateVisibleTableRows();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });

    function getFallbackExample(word, pos, article, meanings) {
        const cleanWord = word.trim();
        const meaning = (meanings && meanings[0]) ? meanings[0].toLowerCase() : 'this';
        const cleanMeaning = meaning.replace(/^(the|a|to)\s+/i, '');

        if (pos === 'Noun') {
            const art = article || 'das';
            const capWord = cleanWord.charAt(0).toUpperCase() + cleanWord.slice(1);
            return {
                german: `Ich sehe ${art === 'der' ? 'den' : art === 'die' ? 'die' : 'das'} ${capWord}.`,
                english: `I see the ${cleanMeaning}.`
            };
        } else if (pos === 'Verb') {
            const verb = cleanWord.toLowerCase();
            return {
                german: `Wir wollen heute ${verb}.`,
                english: `We want to ${cleanMeaning} today.`
            };
        } else if (pos === 'Adjective') {
            const adj = cleanWord.toLowerCase();
            return {
                german: `Das ist ein ${adj}es Beispiel.`,
                english: `That is a ${cleanMeaning} example.`
            };
        } else if (pos === 'Adverb') {
            const adv = cleanWord.toLowerCase();
            return {
                german: `Er läuft sehr ${adv}.`,
                english: `He runs very ${cleanMeaning}.`
            };
        } else {
            return {
                german: `Kannst du mir das Wort "${cleanWord}" erklären?`,
                english: `Can you explain the word "${cleanWord}" to me?`
            };
        }
    }

    function showWordDetails(id) {
        const item = fullData.find(w => w.id === id);
        if (!item) return;
        
        const articleTextClass = item.article ? `art-text-${item.article}` : '';
        const modalBody = document.getElementById('wordModalBody');
        
        let meaningsHtml = item.meanings.map(m => `<li class="mb-1">${m}</li>`).join('');
        
        // Ensure there is at least one example
        let displayExamples = [...(item.examples || [])];
        if (displayExamples.length === 0) {
            displayExamples.push(getFallbackExample(item.word, item.pos, item.article, item.meanings));
        }

        let examplesHtml = displayExamples.map(e => {
            if (typeof e === 'object' && e !== null && e.german) {
                return `<li class="mb-2">
                    <div class="fw-semibold text-dark">${e.german}</div>
                    <div class="small text-muted">${e.english}</div>
                </li>`;
            } else {
                return `<li class="mb-2"><em>${e}</em></li>`;
            }
        }).join('');
        
        let verbDetailsHtml = '';
        if (item.pos === 'Verb' && item.verb_details) {
            verbDetailsHtml = `
                <div class="bg-light p-3 rounded mb-3 text-dark">
                    <h6 class="fw-bold mb-2">Conjugations & Details</h6>
                    <div class="row g-2 small">
                        ${item.verb_details.prateritum ? `<div class="col-6"><strong>Präteritum:</strong> ${item.verb_details.prateritum}</div>` : ''}
                        ${item.verb_details.partizip2 ? `<div class="col-6"><strong>Partizip II:</strong> ${item.verb_details.partizip2}</div>` : ''}
                        ${item.verb_details.plusquamperfekt ? `<div class="col-6"><strong>Plusquamperfekt:</strong> ${item.verb_details.plusquamperfekt}</div>` : ''}
                        ${item.verb_details.type ? `<div class="col-12 mt-2"><span class="badge bg-secondary">${item.verb_details.type}</span></div>` : ''}
                    </div>
                </div>
            `;
        }

        // Build synonyms section with dynamic German and English examples for each synonym
        let synonymsHtml = '';
        if (item.synonyms && item.synonyms.length > 0) {
            const synonymsListHtml = item.synonyms.map(syn => {
                const cleanSyn = syn.trim();
                const synLower = cleanSyn.toLowerCase();
                const foundSynWord = fullData.find(w => w.word.toLowerCase() === synLower);
                
                let synExample = null;
                if (foundSynWord && foundSynWord.examples && foundSynWord.examples.length > 0) {
                    synExample = foundSynWord.examples[0];
                }
                
                if (!synExample) {
                    synExample = getFallbackExample(
                        cleanSyn, 
                        foundSynWord ? foundSynWord.pos : item.pos, 
                        foundSynWord ? foundSynWord.article : '', 
                        foundSynWord ? foundSynWord.meanings : item.meanings
                    );
                }
                
                return `
                    <li class="mb-3 ps-3 border-start border-3 border-info">
                        <div class="fw-bold text-info">${cleanSyn}</div>
                        <div class="text-dark small fw-semibold mt-1">${synExample.german}</div>
                        <div class="text-muted small">${synExample.english}</div>
                    </li>
                `;
            }).join('');

            synonymsHtml = `
                <h5 class="fw-bold border-bottom pb-2 mt-4">Synonyms & Examples</h5>
                <ul class="list-unstyled">
                    ${synonymsListHtml}
                </ul>
            `;
        }

        modalBody.innerHTML = `
            <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <span class="badge bg-secondary me-1">${item.level}</span>
                    <span class="badge bg-primary">${item.pos}</span>
                </div>
                <div>
                    <button class="btn btn-sm btn-outline-primary rounded-circle me-1" onclick="window.vocabApp.openEditWordModal('${item.id}')" title="Edit Word">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-secondary rounded-circle" onclick="window.speakGermanModal('${item.word_raw}')" title="Listen">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                </div>
            </div>
            
            <h1 class="display-5 fw-bold mb-0 notranslate" translate="no">
                ${item.article ? `<span class="${articleTextClass} fs-4">${item.article}</span> ` : ''}${item.word}
            </h1>
            ${item.plural ? `<p class="text-muted fs-5 mb-2 notranslate" translate="no">Plural: ${item.plural}</p>` : '<div class="mb-2"></div>'}
            <div class="mb-4"></div>
            
            ${verbDetailsHtml}

            <h5 class="fw-bold border-bottom pb-2 mt-4">Meanings</h5>
            <ul class="fs-5 mb-4">
                ${meaningsHtml}
            </ul>

            ${examplesHtml ? `
                <h5 class="fw-bold border-bottom pb-2">Examples</h5>
                <ul class="text-muted mb-4">
                    ${examplesHtml}
                </ul>
            ` : ''}

            ${synonymsHtml}
        `;
        
        wordModal.show();
    }
    
    // Global helper for the modal
    window.speakGermanModal = function(text) {
        speakGerman(text);
    };

    function applyFilters() {
        const term = searchInput.value.toLowerCase();
        const level = levelFilter.value;
        const pos = posFilter.value;
        const savedOnly = savedOnlyFilter.checked;
        
        currentData = fullData.filter(item => {
            // Hide sentences from vocabulary list
            if (item.word.trim().split(/\s+/).length > 2) return false;

            // Search
            const matchesSearch = term === '' || 
                                  item.word_raw.toLowerCase().includes(term) || 
                                  item.meanings.some(m => m.toLowerCase().includes(term));
            
            // Level
            const matchesLevel = level === 'all' || item.level === level;
            
            // POS
            const matchesPos = pos === 'all' || item.pos === pos;
            
            // Saved
            const matchesSaved = !savedOnly || intelligence.isWordSaved(item.id);
            
            return matchesSearch && matchesLevel && matchesPos && matchesSaved;
        });
        
        renderPage(1);
    }

    // Debounce for search input
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFilters, 300);
    });
    
    levelFilter.addEventListener('change', applyFilters);
    posFilter.addEventListener('change', applyFilters);
    savedOnlyFilter.addEventListener('change', applyFilters);

    // Initial render — table is default
    renderPage(1);

    // --- Toast Utility ---
    function showToast(msg) {
        let toast = document.getElementById('vocab-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'vocab-toast';
            toast.style.cssText = 'position:fixed;bottom:110px;right:30px;z-index:9999;background:var(--bs-dark);color:#fff;padding:10px 18px;border-radius:12px;font-size:0.9rem;opacity:0;transition:opacity 0.3s;max-width:300px;';
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.style.opacity = '1';
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2800);
    }

    const vocabApp = {
        toggleFilters: () => {
            const nav = document.getElementById('vocab-nav-col');
            const content = document.getElementById('vocab-content-col');
            const isHidden = nav.classList.contains('d-none');
            if (isHidden) {
                nav.classList.remove('d-none');
                content.classList.remove('col-md-12');
                content.classList.add('col-md-9');
            } else {
                nav.classList.add('d-none');
                content.classList.remove('col-md-9');
                content.classList.add('col-md-12');
            }
        },

        jumpToBookmark: () => {
            const bookmarkId = localStorage.getItem(BOOKMARK_KEY);
            if (!bookmarkId) {
                showToast('No bookmark set yet. Click the 🔖 icon next to any word to set one!');
                return;
            }
            // Find the word in the full dataset (regardless of current filter)
            const wordIndex = currentData.findIndex(w => w.id === bookmarkId);
            if (wordIndex === -1) {
                // Word not in current filtered view — search for it globally
                const word = fullData.find(w => w.id === bookmarkId);
                if (!word) { showToast('Bookmarked word not found.'); return; }
                // Reset filters and find it
                document.getElementById('searchInput').value = '';
                document.getElementById('levelFilter').value = 'all';
                document.getElementById('posFilter').value = 'all';
                document.getElementById('savedOnlyFilter').checked = false;
                currentData = [...fullData];
                const newIndex = currentData.findIndex(w => w.id === bookmarkId);
                if (currentView === 'table') {
                    renderTableVirtual();
                    setTimeout(() => {
                        tableContainer.scrollTop = newIndex * rowHeight;
                    }, 100);
                } else {
                    const page = Math.ceil((newIndex + 1) / itemsPerPage);
                    currentPage = page;
                    renderPage(page);
                }
                showToast(`Jumped to bookmarked word!`);
            } else {
                if (currentView === 'table') {
                    tableContainer.scrollTop = wordIndex * rowHeight;
                    showToast(`Jumped to your bookmark!`);
                } else {
                    const page = Math.ceil((wordIndex + 1) / itemsPerPage);
                    currentPage = page;
                    renderPage(page);
                    showToast(`Jumped to page ${page} for your bookmark!`);
                }
            }
        },

        switchView: (viewMode) => {
            currentView = viewMode;
            renderPage(1);
        },

        sortData: (by, order) => {
            currentData.sort((a, b) => {
                let valA = a[by] || '';
                let valB = b[by] || '';
                if (typeof valA === 'string') valA = valA.toLowerCase();
                if (typeof valB === 'string') valB = valB.toLowerCase();
                
                if (valA < valB) return order === 'asc' ? -1 : 1;
                if (valA > valB) return order === 'asc' ? 1 : -1;
                return 0;
            });
            renderPage(1);
        },
        
        openAddWordModal: () => {
            document.getElementById('editWordForm').reset();
            document.getElementById('editWordId').value = '';
            document.getElementById('editWordModalTitle').innerText = 'Add New Word';
            new bootstrap.Modal(document.getElementById('editWordModal')).show();
        },
        
        openEditWordModal: (id) => {
            const item = fullData.find(w => w.id === id);
            if (!item) return;
            
            document.getElementById('editWordId').value = item.id;
            document.getElementById('editWordText').value = item.word;
            document.getElementById('editWordArticle').value = item.article || '';
            document.getElementById('editWordPos').value = item.pos || '';
            document.getElementById('editWordLevel').value = item.level || '';
            document.getElementById('editWordPlural').value = item.plural || '';
            document.getElementById('editWordSynonyms').value = item.synonyms ? item.synonyms.join(', ') : '';
            document.getElementById('editWordMeanings').value = item.meanings.join(', ');
            document.getElementById('editWordExamples').value = item.examples.join('\n');
            
            document.getElementById('editWordModalTitle').innerText = 'Edit Word';
            bootstrap.Modal.getInstance(document.getElementById('wordModal'))?.hide();
            new bootstrap.Modal(document.getElementById('editWordModal')).show();
        },
        
        saveEditedWord: () => {
            const form = document.getElementById('editWordForm');
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            
            const id = document.getElementById('editWordId').value || 'custom_' + Date.now();
            const word = document.getElementById('editWordText').value.trim();
            const article = document.getElementById('editWordArticle').value;
            const pos = document.getElementById('editWordPos').value;
            const level = document.getElementById('editWordLevel').value;
            const plural = document.getElementById('editWordPlural').value.trim();
            const synonyms = document.getElementById('editWordSynonyms').value.split(',').map(s => s.trim()).filter(s => s);
            const meanings = document.getElementById('editWordMeanings').value.split(',').map(s => s.trim()).filter(s => s);
            const examples = document.getElementById('editWordExamples').value.split('\n').map(s => s.trim()).filter(s => s);
            
            const word_raw = article ? `${article} ${word}` : word;
            
            const updatedWord = {
                id,
                word,
                word_raw,
                article,
                pos,
                level,
                plural,
                synonyms,
                meanings,
                examples,
                tags: [level, pos]
            };
            
            // Save to Intelligence layer
            intelligence.saveCustomVocab(updatedWord);
            
            // Update local memory data
            const index = fullData.findIndex(w => w.id === id);
            if (index > -1) {
                fullData[index] = updatedWord;
            } else {
                fullData.unshift(updatedWord); // add to top
            }
            
            bootstrap.Modal.getInstance(document.getElementById('editWordModal'))?.hide();
            
            // Re-apply filters and re-render
            applyFilters();
        }
    };

    // --- Anki / CSV Importer Wizard State & Logic ---
    let importedRawData = null;
    let computedImportWords = [];
    let currentImportStep = 1;
    const ankiImportModal = new bootstrap.Modal(document.getElementById('ankiImportModal'));

    function validateGermanEnglish(rows, wordColIndex, meaningColIndex) {
        if (!rows || rows.length === 0) return { isValid: false, reason: "No data rows found." };
        if (isNaN(wordColIndex) || isNaN(meaningColIndex)) return { isValid: false, reason: "Please map both German Word and English Meaning." };

        // Take up to 50 samples
        const sampleRows = rows.slice(0, 50);
        let germanScore = 0;
        let englishScore = 0;

        // German stopwords and characters
        const germanStopwords = /\b(der|die|das|ein|eine|und|ist|sind|haben|sein|mit|von|zu|für|nicht|ich|du|er|sie|es|wir|ihr)\b/i;
        const germanChars = /[äöüßÄÖÜ]/;
        
        // English stopwords
        const englishStopwords = /\b(the|and|of|to|in|is|you|that|it|he|was|for|on|are|as|with|his|they|i|at|be|this|have|from|or|had|by|word|but|not|what|some|we|can|out|other|were|all|there|when|up|use|your|how|said|an|each|she)\b/i;

        sampleRows.forEach(row => {
            const wordVal = String(row[wordColIndex] || '').trim();
            const meaningVal = String(row[meaningColIndex] || '').trim();

            let rowGermanMatched = false;
            let rowEnglishMatched = false;

            // 1. Stopword / character check
            if (germanStopwords.test(wordVal) || germanChars.test(wordVal)) {
                rowGermanMatched = true;
            }
            if (englishStopwords.test(meaningVal)) {
                rowEnglishMatched = true;
            }

            // 2. Dictionary match check (overlap with our vocabulary database)
            if (!rowGermanMatched && fullData && fullData.length > 0) {
                const cleanWord = wordVal.toLowerCase().replace(/^(der|die|das)\s+/, '');
                const foundInDict = fullData.some(item => {
                    const w = item.word.toLowerCase();
                    return w === cleanWord || w === wordVal.toLowerCase();
                });
                if (foundInDict) {
                    rowGermanMatched = true;
                }
            }

            if (!rowEnglishMatched && fullData && fullData.length > 0) {
                const cleanMeaning = meaningVal.toLowerCase();
                const foundInDict = fullData.some(item => {
                    return item.meanings.some(m => {
                        const ml = m.toLowerCase();
                        return ml === cleanMeaning || ml.includes(cleanMeaning) || cleanMeaning.includes(ml);
                    });
                });
                if (foundInDict) {
                    rowEnglishMatched = true;
                }
            }

            if (rowGermanMatched) germanScore++;
            if (rowEnglishMatched) englishScore++;
        });

        // Threshold check: expect at least 8% of checked samples to match (or minimum 1 matching card)
        const minGermanThreshold = Math.max(1, Math.round(sampleRows.length * 0.08));
        const minEnglishThreshold = Math.max(1, Math.round(sampleRows.length * 0.08));

        const isGerman = germanScore >= minGermanThreshold;
        const isEnglish = englishScore >= minEnglishThreshold;

        return {
            isValid: isGerman && isEnglish,
            isGerman,
            isEnglish,
            germanScore,
            englishScore,
            totalChecked: sampleRows.length
        };
    }

    function runValidation() {
        const wordColIndex = parseInt(document.getElementById('ankiMapWord').value);
        const meaningColIndex = parseInt(document.getElementById('ankiMapMeaning').value);
        const alertEl = document.getElementById('ankiValidationAlert');
        const nextBtn = document.getElementById('ankiNextBtn');

        if (isNaN(wordColIndex) || isNaN(meaningColIndex)) {
            nextBtn.disabled = true;
            return;
        }

        const validation = validateGermanEnglish(importedRawData, wordColIndex, meaningColIndex);
        if (validation.isValid) {
            alertEl.classList.add('d-none');
            nextBtn.disabled = false;
        } else {
            let reason = "The selected fields do not appear to contain German-English vocabulary.";
            if (!validation.isGerman && !validation.isEnglish) {
                reason = "No German words or English meanings detected in the mapped columns.";
            } else if (!validation.isGerman) {
                reason = "German Word column fails validation: No German-like words found.";
            } else if (!validation.isEnglish) {
                reason = "English Meaning column fails validation: No English-like words found.";
            }
            
            document.getElementById('ankiValidationMessage').innerHTML = `<strong>Validation Failed:</strong> ${reason} Please verify your mapped columns.`;
            alertEl.classList.remove('d-none');
            nextBtn.disabled = true;
        }
    }

    async function fetchImportFromUrl() {
        const urlInput = document.getElementById('ankiImportUrl');
        const feedback = document.getElementById('urlImportFeedback');
        const loadingOverlay = document.getElementById('ankiImportLoading');
        const loadingText = document.getElementById('ankiImportLoadingText');
        const url = urlInput.value.trim();

        if (!url) {
            feedback.textContent = 'Please enter a valid URL.';
            feedback.classList.remove('d-none');
            return;
        }

        feedback.classList.add('d-none');
        loadingOverlay.classList.remove('d-none');
        loadingOverlay.classList.add('d-flex');
        loadingText.textContent = "Downloading deck from web link...";

        try {
            // URL translation logic for Dropbox and Google Drive
            let targetUrl = url;
            if (targetUrl.includes('dropbox.com') && targetUrl.endsWith('?dl=0')) {
                targetUrl = targetUrl.replace('?dl=0', '?dl=1');
            } else if (targetUrl.includes('drive.google.com')) {
                const gdMatch = targetUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
                if (gdMatch && gdMatch[1]) {
                    targetUrl = `https://drive.google.com/uc?export=download&id=${gdMatch[1]}`;
                }
            }

            let response;
            try {
                response = await fetch(targetUrl);
            } catch (e) {
                console.log("Direct fetch blocked by CORS, trying public proxy...");
                const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`;
                response = await fetch(proxyUrl);
            }

            if (!response.ok) {
                throw new Error(`Failed to fetch file (HTTP status ${response.status})`);
            }

            // Extract filename
            let filename = 'deck.apkg';
            try {
                const urlObj = new URL(targetUrl);
                const pathSegments = urlObj.pathname.split('/');
                filename = pathSegments[pathSegments.length - 1] || 'deck.apkg';
            } catch (e) {
                filename = 'deck.apkg';
            }

            // Suffix overrides based on raw URL matching
            if (url.toLowerCase().includes('.apkg')) {
                filename = 'deck.apkg';
            } else if (url.toLowerCase().includes('.csv')) {
                filename = 'deck.csv';
            } else if (url.toLowerCase().includes('.tsv')) {
                filename = 'deck.tsv';
            } else if (url.toLowerCase().includes('.txt')) {
                filename = 'deck.txt';
            }

            const isBinary = filename.toLowerCase().endsWith('.apkg');
            let parsedRows = [];

            if (isBinary) {
                loadingText.textContent = "Extracting Anki database...";
                const arrayBuffer = await response.arrayBuffer();
                const notes = await parseApkgData(arrayBuffer);
                if (notes.length === 0) {
                    throw new Error("No notes found in Anki package database.");
                }
                parsedRows = notes.map(n => n.fields);
            } else {
                loadingText.textContent = "Parsing text columns...";
                const text = await response.text();
                parsedRows = parseTextData(text, filename);
                if (parsedRows.length === 0) {
                    throw new Error("No rows found. Check the file content.");
                }
            }

            importedRawData = parsedRows;
            setupMappingUI();
            showImportStep(2);
        } catch (err) {
            console.error("Link import failed:", err);
            feedback.textContent = `Error: ${err.message}. Please check that the URL points to a public file.`;
            feedback.classList.remove('d-none');
        } finally {
            loadingOverlay.classList.remove('d-flex');
            loadingOverlay.classList.add('d-none');
        }
    }

    async function processImportFiles(files) {
        if (!files || files.length === 0) return;

        const loadingOverlay = document.getElementById('ankiImportLoading');
        const loadingText = document.getElementById('ankiImportLoadingText');
        
        loadingOverlay.classList.remove('d-none');
        loadingOverlay.classList.add('d-flex');

        let allRows = [];
        let maxCols = 0;

        try {
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                loadingText.textContent = `Processing file ${i + 1} of ${files.length} (${file.name})...`;

                let parsedRows = [];
                if (file.name.endsWith('.apkg')) {
                    const arrayBuffer = await file.arrayBuffer();
                    const notes = await parseApkgData(arrayBuffer);
                    parsedRows = notes.map(n => n.fields);
                } else if (file.name.endsWith('.txt') || file.name.endsWith('.csv') || file.name.endsWith('.tsv')) {
                    const text = await file.text();
                    parsedRows = parseTextData(text, file.name);
                } else {
                    throw new Error(`Unsupported file format for "${file.name}". Please upload .apkg, .txt, .csv, or .tsv.`);
                }

                if (parsedRows.length > 0) {
                    allRows = allRows.concat(parsedRows);
                    parsedRows.forEach(r => {
                        if (r.length > maxCols) maxCols = r.length;
                    });
                }
            }

            if (allRows.length === 0) {
                throw new Error("No notes or rows could be parsed from the selected file(s).");
            }

            // Pad all rows to match maxCols to prevent index out of bounds in mapping
            importedRawData = allRows.map(row => {
                const padded = [...row];
                while (padded.length < maxCols) {
                    padded.push('');
                }
                return padded;
            });

            setupMappingUI();
            showImportStep(2);
        } catch (error) {
            console.error("Anki import error:", error);
            alert(`Error: ${error.message}`);
        } finally {
            loadingOverlay.classList.remove('d-flex');
            loadingOverlay.classList.add('d-none');
        }
    }

    function setupMappingUI() {
        if (!importedRawData || importedRawData.length === 0) return;
        
        const firstRow = importedRawData[0];
        const numCols = firstRow.length;

        const selects = ['ankiMapWord', 'ankiMapMeaning', 'ankiMapArticle', 'ankiMapPlural', 'ankiMapPos'];
        
        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (!select) return;
            
            const hasDefault = selectId !== 'ankiMapWord' && selectId !== 'ankiMapMeaning';
            select.innerHTML = '';
            if (hasDefault) {
                const opt = document.createElement('option');
                opt.value = "";
                opt.textContent = selectId === 'ankiMapArticle' || selectId === 'ankiMapPlural' 
                    ? "-- Autodetect or None --" 
                    : "-- None / Default --";
                select.appendChild(opt);
            }

            for (let i = 0; i < numCols; i++) {
                const opt = document.createElement('option');
                opt.value = i;
                const sampleText = firstRow[i] ? `(e.g., "${firstRow[i].substring(0, 15)}")` : '(empty)';
                opt.textContent = `Field ${i + 1} ${sampleText}`;
                select.appendChild(opt);
            }
        });

        // Set defaults
        const wordSelect = document.getElementById('ankiMapWord');
        const meaningSelect = document.getElementById('ankiMapMeaning');
        if (wordSelect && numCols > 0) wordSelect.value = 0;
        if (meaningSelect && numCols > 1) meaningSelect.value = 1;

        // Guess optional fields
        const articleSelect = document.getElementById('ankiMapArticle');
        const pluralSelect = document.getElementById('ankiMapPlural');
        const posSelect = document.getElementById('ankiMapPos');
        
        for (let i = 0; i < numCols; i++) {
            const val = String(firstRow[i]).trim().toLowerCase();
            if (articleSelect && (val === 'der' || val === 'die' || val === 'das' || val === 'article')) {
                articleSelect.value = i;
            }
            if (pluralSelect && (val.startsWith('-') || val.includes('plural'))) {
                pluralSelect.value = i;
            }
            if (posSelect && (val === 'noun' || val === 'verb' || val === 'adjective' || val === 'part of speech' || val === 'pos')) {
                posSelect.value = i;
            }
        }

        // Fill Preview Table
        const head = document.getElementById('ankiPreviewHead');
        const body = document.getElementById('ankiPreviewBody');
        document.getElementById('ankiTotalCardsCount').textContent = `${importedRawData.length} cards found`;

        head.innerHTML = '';
        const trHead = document.createElement('tr');
        for (let i = 0; i < numCols; i++) {
            const th = document.createElement('th');
            th.textContent = `Field ${i + 1}`;
            trHead.appendChild(th);
        }
        head.appendChild(trHead);

        body.innerHTML = '';
        const previewRows = importedRawData.slice(0, 3);
        previewRows.forEach(row => {
            const tr = document.createElement('tr');
            for (let i = 0; i < numCols; i++) {
                const td = document.createElement('td');
                td.textContent = row[i] || '';
                tr.appendChild(td);
            }
            body.appendChild(tr);
        });

        // Attach onchange validation handlers
        document.getElementById('ankiMapWord').onchange = runValidation;
        document.getElementById('ankiMapMeaning').onchange = runValidation;

        // Run validation initially
        runValidation();
    }

    function showImportStep(step) {
        currentImportStep = step;
        
        document.querySelectorAll('.import-step').forEach(el => el.classList.add('d-none'));
        document.getElementById(`ankiImportStep${step}`).classList.remove('d-none');

        const prevBtn = document.getElementById('ankiPrevBtn');
        const nextBtn = document.getElementById('ankiNextBtn');

        if (step === 1) {
            prevBtn.classList.add('d-none');
            nextBtn.disabled = true;
            nextBtn.innerHTML = `Next <i class="fa-solid fa-arrow-right ms-1"></i>`;
        } else if (step === 2) {
            prevBtn.classList.remove('d-none');
            nextBtn.disabled = false;
            nextBtn.innerHTML = `Next <i class="fa-solid fa-arrow-right ms-1"></i>`;
        } else if (step === 3) {
            prevBtn.classList.remove('d-none');
            nextBtn.disabled = false;
            nextBtn.innerHTML = `<i class="fa-solid fa-file-import me-1"></i> Import`;
        }
    }

    function prepareConfirmationStep() {
        const wordColIndex = parseInt(document.getElementById('ankiMapWord').value);
        const meaningColIndex = parseInt(document.getElementById('ankiMapMeaning').value);
        const articleColIndex = document.getElementById('ankiMapArticle').value;
        const pluralColIndex = document.getElementById('ankiMapPlural').value;
        const posColIndex = document.getElementById('ankiMapPos').value;
        const defaultLevel = document.getElementById('ankiDefaultLevel').value;

        const articleIdx = articleColIndex !== "" ? parseInt(articleColIndex) : null;
        const pluralIdx = pluralColIndex !== "" ? parseInt(pluralColIndex) : null;
        const posIdx = posColIndex !== "" ? parseInt(posColIndex) : null;

        computedImportWords = [];
        let total = 0;
        let newCount = 0;
        let updateCount = 0;

        // Build a fast lookup map of existing words to avoid O(N) lookup inside the loop
        const existingWordsMap = new Map();
        fullData.forEach(w => {
            const key = `${(w.article || '').toLowerCase()}:${w.word.toLowerCase()}`;
            existingWordsMap.set(key, w);
        });

        const wordLookupMap = new Map();
        fullData.forEach(w => {
            if (w.word) {
                wordLookupMap.set(w.word.toLowerCase(), w);
            }
        });

        const stopwords = new Set([
            'der', 'die', 'das', 'ein', 'eine', 'einer', 'einem', 'einen', 'eines',
            'und', 'ist', 'sind', 'haben', 'sein', 'mit', 'von', 'zu', 'für', 'nicht',
            'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'aber', 'alles', 'war', 'im',
            'in', 'an', 'als', 'wie', 'auf', 'aus', 'bei', 'dem', 'den', 'des', 'nach', 'oder'
        ]);

        const processedImportKeys = new Set();

        importedRawData.forEach(row => {
            const rawWord = String(row[wordColIndex] || '').trim();
            const rawMeaning = String(row[meaningColIndex] || '').trim();
            
            if (!rawWord || !rawMeaning) return;

            // Check if this row is a statement/sentence instead of a single word (tokens count > 2)
            const cleanTextForTokenizing = rawWord.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
            const tokens = cleanTextForTokenizing.split(/\s+/).map(t => t.trim()).filter(t => t.length > 0);

            if (tokens.length > 2) {
                // This is a sentence statement! Process each token
                tokens.forEach((token, tokenIdx) => {
                    let cleanToken = token;
                    
                    // If first word, check database to see if it should stay capitalized or become lowercase
                    if (tokenIdx === 0) {
                        const existsAsCapitalized = fullData.some(w => w.word === cleanToken);
                        if (!existsAsCapitalized) {
                            cleanToken = cleanToken.charAt(0).toLowerCase() + cleanToken.slice(1);
                        }
                    }

                    const lowercaseToken = cleanToken.toLowerCase();
                    const existingWord = wordLookupMap.get(lowercaseToken);

                    if (existingWord) {
                        // Word exists! Add the sentence as an example
                        existingWord.examples = existingWord.examples || [];
                        const alreadyHasExample = existingWord.examples.some(ex => 
                            (typeof ex === 'object' && ex.german.toLowerCase() === rawWord.toLowerCase()) ||
                            (typeof ex === 'string' && ex.toLowerCase() === rawWord.toLowerCase())
                        );

                        if (!alreadyHasExample) {
                            existingWord.examples.push({
                                german: rawWord,
                                english: rawMeaning
                            });

                            // Add/update in computedImportWords
                            const idx = computedImportWords.findIndex(w => w.id === existingWord.id);
                            if (idx > -1) {
                                computedImportWords[idx] = existingWord;
                            } else {
                                computedImportWords.push(existingWord);
                                updateCount++;
                            }
                        }
                    } else {
                        // Word doesn't exist! Create a new separate card/row for this word alone
                        const tempKey = `:${lowercaseToken}`;
                        if (processedImportKeys.has(tempKey)) {
                            // If we already added this new word during this import, just append the example
                            const idx = computedImportWords.findIndex(w => w.word.toLowerCase() === lowercaseToken);
                            if (idx > -1) {
                                const wordObj = computedImportWords[idx];
                                wordObj.examples = wordObj.examples || [];
                                const alreadyHas = wordObj.examples.some(ex => 
                                    (typeof ex === 'object' && ex.german.toLowerCase() === rawWord.toLowerCase()) ||
                                    (typeof ex === 'string' && ex.toLowerCase() === rawWord.toLowerCase())
                                );
                                if (!alreadyHas) {
                                    wordObj.examples.push({
                                        german: rawWord,
                                        english: rawMeaning
                                    });
                                }
                            }
                            return;
                        }

                        processedImportKeys.add(tempKey);
                        newCount++;

                        const isCapitalized = cleanToken.charAt(0) === cleanToken.charAt(0).toUpperCase() && cleanToken.charAt(0) !== cleanToken.charAt(0).toLowerCase();
                        const guessedPos = isCapitalized ? 'Noun' : 'Other';

                        computedImportWords.push({
                            id: `custom_anki_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                            word: cleanToken,
                            word_raw: cleanToken,
                            article: '',
                            pos: guessedPos,
                            level: defaultLevel,
                            plural: '',
                            meanings: [`[From sentence: "${rawMeaning}"]`],
                            synonyms: [],
                            examples: [{
                                german: rawWord,
                                english: rawMeaning
                            }],
                            tags: [defaultLevel, guessedPos]
                        });
                    }
                });

                total++;
                return;
            }

            const rawArticle = articleIdx !== null ? String(row[articleIdx] || '') : '';
            const rawPlural = pluralIdx !== null ? String(row[pluralIdx] || '') : '';
            const rawPos = posIdx !== null ? String(row[posIdx] || '') : 'Noun';

            const norm = normalizeWordData(rawWord, rawArticle, rawPlural);
            const meanings = rawMeaning.split(/[,;\n]+/).map(m => m.trim()).filter(m => m);
            const word_raw = norm.article ? `${norm.article} ${norm.word}` : norm.word;
            
            const key = `${(norm.article || '').toLowerCase()}:${norm.word.toLowerCase()}`;
            
            // Deduplicate during this import run
            if (processedImportKeys.has(key)) return;
            processedImportKeys.add(key);

            total++;

            const existing = existingWordsMap.get(key);
            const id = existing ? existing.id : `custom_anki_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
            
            if (existing) {
                // Merge meanings
                existing.meanings = Array.from(new Set([...existing.meanings, ...meanings]));
                const idx = computedImportWords.findIndex(w => w.id === existing.id);
                if (idx > -1) {
                    computedImportWords[idx] = existing;
                } else {
                    computedImportWords.push(existing);
                    updateCount++;
                }
            } else {
                newCount++;
                computedImportWords.push({
                    id,
                    word: norm.word,
                    word_raw,
                    article: norm.article,
                    pos: rawPos,
                    level: defaultLevel,
                    plural: norm.plural,
                    meanings,
                    synonyms: [],
                    examples: [],
                    tags: [defaultLevel, rawPos]
                });
            }
        });

        document.getElementById('ankiSummaryText').textContent = `Found ${total} vocabulary words. Click Import to add them to your database.`;
        document.getElementById('ankiStatTotal').textContent = total;
        document.getElementById('ankiStatNew').textContent = newCount;
        document.getElementById('ankiStatUpdate').textContent = updateCount;
    }

    function executeImport() {
        const loadingOverlay = document.getElementById('ankiImportLoading');
        loadingOverlay.classList.remove('d-none');
        loadingOverlay.classList.add('d-flex');
        document.getElementById('ankiImportLoadingText').textContent = "Saving words...";

        setTimeout(() => {
            try {
                // Bulk save to local storage custom database
                intelligence.saveCustomVocabList(computedImportWords);

                // Build a fast lookup map of existing fullData indexes to avoid O(N) nested loop searches
                const fullDataMap = new Map(fullData.map((w, idx) => [w.id, idx]));
                const newWords = [];

                computedImportWords.forEach(wordObj => {
                    if (fullDataMap.has(wordObj.id)) {
                        const idx = fullDataMap.get(wordObj.id);
                        fullData[idx] = wordObj; // In-place update
                    } else {
                        newWords.push(wordObj); // Keep to prepend
                    }
                });

                if (newWords.length > 0) {
                    const temp = [...fullData];
                    fullData.length = 0;
                    newWords.forEach(w => fullData.push(w));
                    temp.forEach(w => fullData.push(w));
                }

                ankiImportModal.hide();
                
                // Update total count counter on Dashboard
                baseVocabularyCount = fullData.filter(item => item.word.trim().split(/\s+/).length <= 2).length;
                const countEl = document.getElementById('totalVocabCount');
                if (countEl) {
                    countEl.innerText = baseVocabularyCount.toLocaleString();
                }
                
                showToast(`Successfully imported ${computedImportWords.length} words!`);
                
                // Reset states
                importedRawData = null;
                computedImportWords = [];
                document.getElementById('ankiFileInput').value = '';

                applyFilters();
            } catch (err) {
                console.error("Failed to execute import:", err);
                alert(`Import failed: ${err.message}`);
            } finally {
                loadingOverlay.classList.remove('d-flex');
                loadingOverlay.classList.add('d-none');
            }
        }, 100);
    }

    // Attach File Upload Event Listeners
    const ankiFileInput = document.getElementById('ankiFileInput');
    const ankiDropZone = document.getElementById('ankiDropZone');
    
    if (ankiFileInput && ankiDropZone) {
        ankiDropZone.addEventListener('click', () => ankiFileInput.click());
        
        ankiDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            ankiDropZone.classList.add('dragover');
        });
        
        ankiDropZone.addEventListener('dragleave', () => {
            ankiDropZone.classList.remove('dragover');
        });
        
        ankiDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            ankiDropZone.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                processImportFiles(e.dataTransfer.files);
            }
        });
        
        ankiFileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                processImportFiles(e.target.files);
            }
        });
    }

    // Extend vocabApp methods
    Object.assign(vocabApp, {
        getVocabularyCount: () => baseVocabularyCount,
        openAnkiImportModal: () => {
            showImportStep(1);
            ankiImportModal.show();
        },
        fetchImportFromUrl,
        ankiNextStep: () => {
            if (currentImportStep === 1) {
                // Not reachable
            } else if (currentImportStep === 2) {
                prepareConfirmationStep();
                showImportStep(3);
            } else if (currentImportStep === 3) {
                executeImport();
            }
        },
        ankiPrevStep: () => {
            if (currentImportStep === 2) {
                showImportStep(1);
            } else if (currentImportStep === 3) {
                showImportStep(2);
            }
        }
    });

    return vocabApp;
}
