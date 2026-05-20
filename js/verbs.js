export function initVerbs(fullData, intelligence) {
    let verbsData = fullData.filter(item => item.pos && item.pos.toLowerCase() === 'verb');
    let currentData = [...verbsData];
    
    const tableBody = document.getElementById('verbTableBody');
    const scroller = document.getElementById('virtualVerbScroller');
    const rowHeight = 55; 
    let visibleRowsCount = 30;
    let tableRendered = false;

    function renderVirtualTable() {
        if (!tableBody || !scroller) return;
        
        const scrollTop = scroller.parentElement.scrollTop;
        const viewportHeight = scroller.parentElement.clientHeight;
        
        visibleRowsCount = Math.ceil(viewportHeight / rowHeight) + 10; 
        let startIndex = Math.floor(scrollTop / rowHeight);
        startIndex = Math.max(0, startIndex - 5); 
        const endIndex = Math.min(currentData.length, startIndex + visibleRowsCount);
        
        const totalHeight = currentData.length * rowHeight;
        scroller.style.height = `${totalHeight}px`;
        
        const offsetY = startIndex * rowHeight;
        tableBody.style.transform = `translateY(${offsetY}px)`;
        
        let html = '';
        for (let i = startIndex; i < endIndex; i++) {
            const item = currentData[i];
            const meanings = item.meanings ? item.meanings.join(', ') : '';
            html += `
                <tr onclick="window.verbsApp.openVerbModal('${item.id}')" style="cursor: pointer; height: ${rowHeight}px;">
                    <td><span class="badge bg-secondary">${item.level || 'A1'}</span></td>
                    <td class="fw-bold notranslate" translate="no">${item.word}</td>
                    <td><span class="text-truncate d-inline-block" style="max-width: 250px;">${meanings}</span></td>
                    <td><button class="btn btn-sm btn-outline-primary rounded-pill">View Conjugation</button></td>
                </tr>
            `;
        }
        tableBody.innerHTML = html;
        document.getElementById('verbResultsCount').innerText = currentData.length.toLocaleString();
    }

    if (scroller && scroller.parentElement) {
        scroller.parentElement.addEventListener('scroll', () => {
            requestAnimationFrame(renderVirtualTable);
        });
    }

    function filterData() {
        const searchTerm = document.getElementById('verbSearchInput').value.toLowerCase();
        const levelFilter = document.getElementById('verbLevelFilter').value;

        currentData = verbsData.filter(item => {
            const matchSearch = item.word.toLowerCase().includes(searchTerm) || 
                                (item.meanings && item.meanings.some(m => m.toLowerCase().includes(searchTerm)));
            const matchLevel = levelFilter === 'all' || item.level === levelFilter;
            return matchSearch && matchLevel;
        });

        if (scroller && scroller.parentElement) scroller.parentElement.scrollTop = 0;
        renderVirtualTable();
    }

    document.getElementById('verbSearchInput').addEventListener('input', filterData);
    document.getElementById('verbLevelFilter').addEventListener('change', filterData);

    // Initial render when tab is shown
    document.getElementById('verbs-tab').addEventListener('shown.bs.tab', () => {
        if (!tableRendered) {
            renderVirtualTable();
            tableRendered = true;
        }
    });

    async function fetchConjugation(word) {
        try {
            const response = await fetch(`https://de.wiktionary.org/w/api.php?action=parse&page=${word}&prop=wikitext&format=json&origin=*`);
            const data = await response.json();
            if (data.error) return null;
            const wikitext = data.parse.wikitext['*'];
            
            // Extract from {{Deutsch Verb Übersicht ... }}
            const match = wikitext.match(/{{Deutsch Verb Übersicht([\s\S]*?)}}/);
            if (!match) return null;
            
            const lines = match[1].split('|');
            const conj = {};
            lines.forEach(line => {
                const parts = line.split('=');
                if (parts.length >= 2) {
                    conj[parts[0].trim()] = parts[1].trim();
                }
            });
            return conj;
        } catch (e) {
            console.error("Failed to fetch conjugation", e);
            return null;
        }
    }

    return {
        openVerbModal: async (id) => {
            const item = verbsData.find(w => w.id === id);
            if (!item) return;
            
            const modalBody = document.getElementById('verbModalBody');
            modalBody.innerHTML = `
                <div class="text-center py-5">
                    <div class="spinner-border text-primary" role="status"></div>
                    <p class="mt-3">Fetching live conjugation data from Wiktionary...</p>
                </div>
            `;
            const modal = new bootstrap.Modal(document.getElementById('verbModal'));
            modal.show();

            const conj = await fetchConjugation(item.word);
            
            let conjHtml = '';
            if (conj) {
                conjHtml = `
                    <div class="row g-4 mt-3">
                        <div class="col-md-6">
                            <div class="card bg-light border-0 shadow-sm">
                                <div class="card-body">
                                    <h6 class="fw-bold text-primary border-bottom pb-2">Principal Parts</h6>
                                    <ul class="list-unstyled mb-0">
                                        <li><strong>Präsens (er/sie/es):</strong> <span class="notranslate" translate="no">${conj['Präsens_er, sie, es'] || '-'}</span></li>
                                        <li><strong>Präteritum (ich):</strong> <span class="notranslate" translate="no">${conj['Präteritum_ich'] || '-'}</span></li>
                                        <li><strong>Partizip II:</strong> <span class="notranslate" translate="no">${conj['Partizip II'] || '-'}</span></li>
                                        <li><strong>Hilfsverb:</strong> <span class="notranslate" translate="no">${conj['Hilfsverb'] || 'haben'}</span></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="card bg-light border-0 shadow-sm">
                                <div class="card-body">
                                    <h6 class="fw-bold text-success border-bottom pb-2">Moods & Imperative</h6>
                                    <ul class="list-unstyled mb-0">
                                        <li><strong>Konjunktiv II (ich):</strong> <span class="notranslate" translate="no">${conj['Konjunktiv II_ich'] || '-'}</span></li>
                                        <li><strong>Imperativ (du):</strong> <span class="notranslate" translate="no">${conj['Imperativ Singular'] || '-'}</span></li>
                                        <li><strong>Imperativ (ihr):</strong> <span class="notranslate" translate="no">${conj['Imperativ Plural'] || '-'}</span></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="alert alert-info">
                                <i class="fa-solid fa-info-circle me-2"></i> Using the principal parts, this verb forms the <strong>Perfekt</strong> with <em class="notranslate" translate="no">${conj['Hilfsverb'] || 'haben'}</em> + <em class="notranslate" translate="no">${conj['Partizip II'] || '-'}</em>.
                            </div>
                        </div>
                    </div>
                `;
            } else {
                conjHtml = `<div class="alert alert-warning mt-3">Could not find extended conjugation data for this verb.</div>`;
            }

            modalBody.innerHTML = `
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <span class="badge bg-secondary me-1">${item.level || 'A1'}</span>
                        <span class="badge bg-info">Verb</span>
                    </div>
                </div>
                <h2 class="display-5 fw-bold mb-1 notranslate" translate="no">${item.word}</h2>
                <p class="lead text-muted mb-4">${item.meanings ? item.meanings.join(', ') : ''}</p>
                
                ${item.examples && item.examples.length > 0 ? `
                <h5 class="fw-bold mt-4"><i class="fa-solid fa-book-open text-primary me-2"></i>Examples</h5>
                <ul class="list-group list-group-flush mb-4">
                    ${item.examples.map(ex => `<li class="list-group-item bg-transparent border-light ps-0">${ex}</li>`).join('')}
                </ul>
                ` : ''}
                
                <h5 class="fw-bold mt-4"><i class="fa-solid fa-layer-group text-primary me-2"></i>Live Conjugation</h5>
                ${conjHtml}
            `;
        }
    };
}
