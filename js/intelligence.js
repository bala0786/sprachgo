/**
 * IndexedDB and localStorage migration data storage module
 */

const DB_NAME = 'SprachGoDB';
const STORE_NAME = 'UserDataStore';
const DB_VERSION = 1;

function getIndexedDBData() {
    return new Promise((resolve) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
        
        request.onsuccess = (e) => {
            const db = e.target.result;
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const getReq = store.get('userData');
            
            getReq.onsuccess = () => {
                resolve(getReq.result || null);
            };
            getReq.onerror = () => {
                resolve(null);
            };
        };
        
        request.onerror = () => {
            resolve(null);
        };
    });
}

function saveIndexedDBData(data) {
    return new Promise((resolve) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onsuccess = (e) => {
            const db = e.target.result;
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const putReq = store.put(data, 'userData');
            
            putReq.onsuccess = () => {
                resolve(true);
            };
            putReq.onerror = () => {
                resolve(false);
            };
        };
        
        request.onerror = () => {
            resolve(false);
        };
    });
}

export async function initIntelligence() {
    const STORAGE_KEY = 'deutschmeister_userdata';
    
    // Default structure
    let userData = {
        savedWords: [], // Array of word IDs
        learnedWords: [], // Array of word IDs
        customVocab: [], // Array of custom word objects (added or edited)
        customGrammar: [], // Array of custom grammar topic objects
        progress: {
            quizScores: []
        }
    };

    // Load from IndexedDB
    let dbData = await getIndexedDBData();
    if (dbData) {
        userData = { ...userData, ...dbData };
    } else {
        // Fallback / Migration from localStorage
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                userData = { ...userData, ...parsed };
                // Migrate to IndexedDB
                await saveIndexedDBData(userData);
                // Clear localStorage to free up the 5MB space
                localStorage.removeItem(STORAGE_KEY);
                console.log("Successfully migrated localStorage to IndexedDB storage");
            } catch (e) {
                console.error("Error migrating localStorage data to IndexedDB:", e);
            }
        }
    }

    // Ensure arrays exist
    userData.savedWords = userData.savedWords || [];
    userData.learnedWords = userData.learnedWords || [];
    userData.customVocab = userData.customVocab || [];
    userData.customGrammar = userData.customGrammar || [];
    userData.progress = userData.progress || { quizScores: [] };

    function save() {
        saveIndexedDBData(userData).catch(e => {
            console.error("Failed to save user data to IndexedDB:", e);
        });
    }

    return {
        // --- Saved Words & Progress ---
        toggleSaveWord: (wordId) => {
            if (userData.savedWords.includes(wordId)) {
                userData.savedWords = userData.savedWords.filter(id => id !== wordId);
            } else {
                userData.savedWords.push(wordId);
            }
            save();
            return userData.savedWords.includes(wordId);
        },
        
        isWordSaved: (wordId) => {
            return userData.savedWords.includes(wordId);
        },
        
        getSavedCount: () => {
            return userData.savedWords.length;
        },
        
        markLearned: (wordId) => {
            if (!userData.learnedWords.includes(wordId)) {
                userData.learnedWords.push(wordId);
                save();
            }
        },
        
        getLearnedCount: () => {
            return userData.learnedWords.length;
        },
        
        saveQuizScore: (score, total, level) => {
            userData.progress.quizScores.push({
                score, total, level, date: new Date().toISOString()
            });
            save();
        },
        
        getSavedWords: () => {
            return [...userData.savedWords];
        },

        // --- Custom Vocab ---
        getCustomVocab: () => {
            return userData.customVocab;
        },

        saveCustomVocab: (wordObj) => {
            const index = userData.customVocab.findIndex(w => w.id === wordObj.id);
            if (index > -1) {
                userData.customVocab[index] = wordObj; // Update
            } else {
                userData.customVocab.push(wordObj); // Add
            }
            save();
        },

        saveCustomVocabList: (wordObjList) => {
            const customMap = new Map(userData.customVocab.map((w, idx) => [w.id, idx]));
            wordObjList.forEach(wordObj => {
                if (customMap.has(wordObj.id)) {
                    const idx = customMap.get(wordObj.id);
                    userData.customVocab[idx] = wordObj; // Update
                } else {
                    userData.customVocab.push(wordObj); // Add
                    customMap.set(wordObj.id, userData.customVocab.length - 1);
                }
            });
            save();
        },

        // --- Custom Grammar ---
        getCustomGrammar: () => {
            return userData.customGrammar;
        },

        saveCustomGrammar: (grammarObj) => {
            const index = userData.customGrammar.findIndex(g => g.id === grammarObj.id);
            if (index > -1) {
                userData.customGrammar[index] = grammarObj; // Update
            } else {
                userData.customGrammar.push(grammarObj); // Add
            }
            save();
        },

        // --- Enterprise Export/Import Full Profile ---
        getFullProfileData: () => {
            return userData;
        },

        importProfileData: (importedData) => {
            if (importedData && typeof importedData === 'object') {
                userData = { ...userData, ...importedData };
                userData.customVocab = userData.customVocab || [];
                userData.customGrammar = userData.customGrammar || [];
                save();
                return true;
            }
            return false;
        }
    };
}
