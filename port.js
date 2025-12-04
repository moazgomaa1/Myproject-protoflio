document.addEventListener("DOMContentLoaded", function () {
  const typewriterElement = document.getElementById("typewriter");
  const phrases = [
    "I am a Creative Developer.",
    "I tell stories with code.",
    "I design experiences.",
    "I build digital solutions.",
    "I solve complex problems.",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isEnd = false;

  function typeWriter() {
    isEnd = false;

    // Get current phrase
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      // Remove character
      typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Add character
      typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    // Determine typing speed
    let typeSpeed = isDeleting ? 50 : 100;

    // If word is complete
    if (!isDeleting && charIndex === currentPhrase.length) {
      isEnd = true;
      typeSpeed = 1500; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex++;
      if (phraseIndex >= phrases.length) {
        phraseIndex = 0;
      }
      typeSpeed = 500; // Pause before starting next phrase
    }

    setTimeout(typeWriter, typeSpeed);
  }

  // Start the typewriter effect
  setTimeout(typeWriter, 1000);
});
