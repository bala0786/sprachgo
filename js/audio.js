export function speakGerman(text) {
    if ('speechSynthesis' in window) {
        // Stop any currently playing audio
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'de-DE';
        utterance.rate = 0.9; // Slightly slower for learning
        
        // Try to find a specific German voice, preferably Google Deutsch or similar
        const voices = window.speechSynthesis.getVoices();
        const germanVoice = voices.find(voice => voice.lang === 'de-DE' || voice.lang === 'de_DE');
        
        if (germanVoice) {
            utterance.voice = germanVoice;
        }

        window.speechSynthesis.speak(utterance);
    } else {
        alert("Sorry, your browser doesn't support text to speech!");
    }
}

// Make sure voices are loaded (sometimes takes a moment)
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function() {
        window.speechSynthesis.getVoices();
    };
}
