export function initEnterprise(fullData, intelligence) {
    
    // Legacy CSV export for vocabulary
    function exportToCSV() {
        const savedWords = intelligence.getSavedWords();
        if (savedWords.length === 0) {
            alert("You have no saved words to export!");
            return;
        }

        const dataToExport = fullData.filter(item => savedWords.includes(item.id));
        
        // Define CSV headers
        const headers = ["Word", "Article", "Plural", "Level", "Part of Speech", "Meanings"];
        
        let csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n"
            + dataToExport.map(row => {
                return [
                    `"${row.word.replace(/"/g, '""')}"`,
                    `"${row.article || ''}"`,
                    `"${row.plural || ''}"`,
                    `"${row.level}"`,
                    `"${row.pos}"`,
                    `"${row.meanings.join('; ').replace(/"/g, '""')}"`
                ].join(",");
            }).join("\n");
            
        // Create download link
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "DeutschMeister_Saved_Words.csv");
        document.body.appendChild(link); // Required for FF
        
        link.click();
        document.body.removeChild(link);
    }

    function exportBackup() {
        const profileData = intelligence.getFullProfileData();
        const jsonContent = JSON.stringify(profileData, null, 2);
        
        const blob = new Blob([jsonContent], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `DeutschMeister_Backup_${new Date().toISOString().split('T')[0]}.json`);
        document.body.appendChild(link);
        
        link.click();
        document.body.removeChild(link);
    }

    function importBackup(file) {
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                const success = intelligence.importProfileData(importedData);
                if (success) {
                    alert("Backup successfully imported! The app will now reload.");
                    window.location.reload();
                } else {
                    alert("Failed to import. The file might be corrupted.");
                }
            } catch (error) {
                console.error("Error parsing backup file", error);
                alert("Invalid file format. Please upload a valid JSON backup file.");
            }
        };
        reader.readAsText(file);
    }

    return {
        exportToCSV,
        exportBackup,
        importBackup
    };
}
