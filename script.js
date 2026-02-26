/**
 * Wedding Invitation Script
 * Controls: Countdown, Audio, Navigation, and Animations.
 */

// --- WEDDING DATE CONFIGURATION ---
const weddingDate = new Date('December 28, 2026 20:00:00').getTime();

// --- REAL-TIME COUNTDOWN TIMER ---
const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Time calculations for days, hours, minutes, and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update HTML elements with leading zeros if necessary
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    // Handle Countdown expiration
    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "¡ES HOY!";
    }
}, 1000);

// --- BACKGROUND MUSIC CONTROLLER ---
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;

// Set default volume level
if (music) {
    music.volume = 0.3; // 30% volume
}

/**
 * Toggles the background music state and updates UI icons.
 */
function toggleMusic() {
    if (!music) return;
    
    if (isPlaying) {
        music.pause();
        musicBtn.classList.remove("playing"); // Stops visual animation
        isPlaying = false;
    } else {
        music.play().then(() => {
            musicBtn.classList.add("playing"); // Starts visual animation
            isPlaying = true;
        }).catch(error => {
            console.log("Audio playback blocked by browser policies.", error);
        });
    }
}

// --- SMOOTH NAVIGATION ---
/**
 * Scrolls to a specific section and triggers music on first interaction.
 * @param {string} id - The ID of the target HTML section.
 */
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Auto-start music on first scroll interaction
    if (!isPlaying && music) {
        toggleMusic();
    }
}

// --- SCROLL ANIMATIONS (INTERSECTION OBSERVER) ---
// Initialize observer to watch for elements entering the viewport
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add CSS class to trigger the fadeInUp animation
            entry.target.classList.add('animate-up');
        }
    });
});

// Select and observe the considerations title
const animTitle = document.getElementById('anim-title');
if (animTitle) {
    observer.observe(animTitle);
}

// --- INITIAL AUTOPLAY ATTEMPT ---
window.addEventListener('DOMContentLoaded', () => {
    if (music) {
        let playPromise = music.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // Autoplay successful
                musicBtn.classList.add("playing");
                isPlaying = true;
            }).catch(error => {
                // Autoplay blocked: This is expected in most modern browsers.
                // Music will start after the user clicks a navigation button.
                console.log("Autoplay prevented. Waiting for user interaction.");
            });
        }
    }
});