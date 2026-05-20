export function initScratchpad() {
    const scratchpadHTML = `
        <div id="scratchpad-container" class="scratchpad-closed shadow-lg">
            <div class="scratchpad-header d-flex justify-content-between align-items-center bg-primary text-white p-2 rounded-top glass-navbar">
                <span class="fw-bold"><i class="fa-solid fa-pen-to-square me-2"></i>Notizen (Scratchpad)</span>
                <button id="close-scratchpad" class="btn btn-sm btn-link text-white text-decoration-none"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="scratchpad-body p-2 bg-card rounded-bottom border border-top-0 border-primary-subtle">
                <textarea id="scratchpad-text" class="form-control border-0 bg-transparent" rows="12" placeholder="Type your German notes, translations, or practice sentences here..."></textarea>
                <div class="d-flex justify-content-between mt-2">
                    <button id="clear-scratchpad" class="btn btn-sm btn-outline-danger rounded-pill"><i class="fa-solid fa-trash"></i> Clear</button>
                    <span id="save-status" class="text-success small align-self-center d-none"><i class="fa-solid fa-check"></i> Saved</span>
                </div>
            </div>
        </div>
        <button id="scratchpad-fab" class="btn btn-primary rounded-circle shadow-lg scratchpad-fab" title="Open Scratchpad">
            <i class="fa-solid fa-pen-nib"></i>
        </button>
    `;

    document.body.insertAdjacentHTML('beforeend', scratchpadHTML);

    const fab = document.getElementById('scratchpad-fab');
    const container = document.getElementById('scratchpad-container');
    const closeBtn = document.getElementById('close-scratchpad');
    const textarea = document.getElementById('scratchpad-text');
    const clearBtn = document.getElementById('clear-scratchpad');
    const saveStatus = document.getElementById('save-status');
    let saveTimeout;

    // Load from local storage
    const savedNotes = localStorage.getItem('deutschmeister_scratchpad');
    if (savedNotes) {
        textarea.value = savedNotes;
    }

    fab.addEventListener('click', () => {
        container.classList.toggle('scratchpad-closed');
        if (!container.classList.contains('scratchpad-closed')) {
            textarea.focus();
        }
    });

    closeBtn.addEventListener('click', () => {
        container.classList.add('scratchpad-closed');
    });

    textarea.addEventListener('input', () => {
        localStorage.setItem('deutschmeister_scratchpad', textarea.value);
        
        saveStatus.classList.remove('d-none');
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            saveStatus.classList.add('d-none');
        }, 2000);
    });

    clearBtn.addEventListener('click', () => {
        if(confirm('Are you sure you want to clear your notes?')) {
            textarea.value = '';
            localStorage.removeItem('deutschmeister_scratchpad');
        }
    });
}
