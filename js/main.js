import { loadData } from './dataLoader.js';
import { initVocabulary } from './vocabulary.js';
import { initGrammar } from './grammar.js';
import { initPractice } from './practice.js';
import { initIntelligence } from './intelligence.js';
import { setupThemeToggle } from './theme.js';
import { initEnterprise } from './enterprise.js';
import { initVerbs } from './verbs.js';
import { initScratchpad } from './scratchpad.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Setup Theme
    setupThemeToggle();
    
    // Setup Scratchpad Utility
    initScratchpad();

    try {
        // Load Dataset
        const rawData = await loadData();
        
        // Initialize Intelligence Layer
        const intelligence = await initIntelligence();

        // Merge Custom Vocabulary
        const customVocab = intelligence.getCustomVocab();
        
        // Merge strategy: If custom vocab has same ID, replace it. Otherwise, add it.
        const dataMap = new Map();
        rawData.forEach(item => dataMap.set(item.id, item));
        customVocab.forEach(item => dataMap.set(item.id, item)); // Overwrites or adds
        
        const mergedData = Array.from(dataMap.values());
        
        // Initialize Modules with Merged Data
        const vocabularyApp = initVocabulary(mergedData, intelligence);
        const grammarApp = initGrammar(intelligence);
        const practiceApp = initPractice(mergedData, intelligence);
        const enterpriseApp = initEnterprise(mergedData, intelligence);
        const verbsApp = initVerbs(mergedData, intelligence);
        
        // Expose to window for inline onclick handlers in HTML
        window.vocabApp = vocabularyApp;
        window.practiceApp = practiceApp;
        window.intelligenceApp = intelligence;
        window.enterpriseApp = enterpriseApp;
        window.verbsApp = verbsApp;
        window.grammarApp = initGrammar(intelligence);
        
        // Update Dashboard Stats
        document.getElementById('totalVocabCount').innerText = vocabularyApp.getVocabularyCount().toLocaleString();
        document.getElementById('savedWordsCount').innerText = intelligence.getSavedCount().toLocaleString();
        document.getElementById('wordsLearned').innerText = intelligence.getLearnedCount().toLocaleString();
        
    } catch (error) {
        console.error("Failed to initialize app:", error);
        document.getElementById('vocabLoading').innerHTML = `
            <div class="alert alert-danger" role="alert">
                Failed to load vocabulary data. Please check console for details.
            </div>`;
    }
});
