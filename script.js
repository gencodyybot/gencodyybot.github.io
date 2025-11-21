// CUSTOM CURSOR
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
});

document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
});

// ROBUST TEXT SCRAMBLE EFFECT
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*";

document.querySelectorAll('.scramble-link').forEach(item => {
    item.addEventListener('mouseover', event => {
        
        let iteration = 0;
        
        // FIX 1: Grab the text from the data-value we added in HTML
        // This ensures we always know what the 'real' text is, even if it's currently scrambled
        const originalText = event.target.dataset.value; 
        
        // FIX 2: Clear any existing interval (timer) running on this specific item
        // This stops the "glitching" if you hover multiple times fast
        clearInterval(item.interval); 

        item.interval = setInterval(() => {
            event.target.innerText = originalText
                .split("")
                .map((letter, index) => {
                    // If the iteration has passed this letter, show the real letter
                    if(index < iteration) {
                        return originalText[index];
                    }
                    // Otherwise show a random matrix character
                    return letters[Math.floor(Math.random() * letters.length)];
                })
                .join("");
            
            // Stop the animation when done
            if(iteration >= originalText.length){ 
                clearInterval(item.interval);
            }
            
            iteration += 1 / 3;
        }, 30);
    });
});

// Set current year in footer
document.getElementById('year').innerText = `© ${new Date().getFullYear()}`;