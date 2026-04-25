document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('input-text');
    const wordCountDisplay = document.getElementById('word-count');
    const summarizeBtn = document.getElementById('summarize-btn');
    const clearBtn = document.getElementById('clear-btn');
    const outputArea = document.getElementById('output-area');
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');

    // Mise à jour du compteur de mots
    inputText.addEventListener('input', () => {
        const text = inputText.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        wordCountDisplay.textContent = `${words} mot${words > 1 ? 's' : ''}`;
    });

    // Effacer le champ
    clearBtn.addEventListener('click', () => {
        inputText.value = '';
        wordCountDisplay.textContent = '0 mots';
        outputArea.innerHTML = '<p class="placeholder-text">Le résumé apparaîtra ici après le traitement.</p>';
    });

    // Générer le résumé
    summarizeBtn.addEventListener('click', () => {
        const text = inputText.value.trim();

        if (text.length < 50) {
            alert('Veuillez entrer un texte plus long (au moins 50 caractères) afin de générer un résumé correct.');
            return;
        }

        // Passage en mode chargement
        summarizeBtn.disabled = true;
        summarizeBtn.textContent = 'Traitement en cours...';
        outputArea.innerHTML = '<p class="placeholder-text">Analyse du texte en cours...</p>';

        // Simulation du temps de traitement API
        setTimeout(() => {
            const summary = generateMockSummary(text);
            displayResult(summary);
            
            // Remise à zéro du bouton
            summarizeBtn.disabled = false;
            summarizeBtn.textContent = 'Générer le résumé';
        }, 1200); // 1.2 secondes d'attente
    });

    // Fonction de simulation pour extraire quelques phrases
    function generateMockSummary(text) {
        const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [text];
        if (sentences.length <= 2) return text;
        
        // On prend juste 3 phrases (début, milieu, fin) pour simuler une synthèse simple
        const result = [
            sentences[0].trim(),
            sentences[Math.floor(sentences.length / 2)].trim(),
            sentences[sentences.length - 1].trim()
        ].join(' ');
        
        return result;
    }

    // Affichage brut du texte (plus d'effet "machine à écrire")
    function displayResult(text) {
        outputArea.innerHTML = '';
        const p = document.createElement('p');
        p.textContent = text;
        outputArea.appendChild(p);
    }

    // Fonctionnalité Copier
    copyBtn.addEventListener('click', () => {
        const text = outputArea.innerText;
        if (text && !text.includes('Le résumé apparaîtra ici')) {
            navigator.clipboard.writeText(text);
            const originalText = copyBtn.innerText;
            copyBtn.innerText = 'Copié !';
            setTimeout(() => copyBtn.innerText = originalText, 2000);
        }
    });

    // Fonctionnalité Télécharger
    downloadBtn.addEventListener('click', () => {
        const text = outputArea.innerText;
        if (text && !text.includes('Le résumé apparaîtra ici')) {
            const blob = new Blob([text], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'resume.txt';
            a.click();
            URL.revokeObjectURL(url);
        }
    });
});