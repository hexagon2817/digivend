// Background-Cursor-Animation-Script

// Create particle effect
const particlesContainer = document.getElementById("particles-container");
const particleCount = 80;

// Create particles
for (let i = 0; i < particleCount; i++) {
  createParticle();
}

function createParticle() {
  const particle = document.createElement("div");
  particle.className = "particle";

  // Random size (small)
  const size = Math.random() * 3 + 1;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;

  // Initial position
  resetParticle(particle);

  particlesContainer.appendChild(particle);

  // Animate
  animateParticle(particle);
}

function resetParticle(particle) {
  // Random position
  const posX = Math.random() * 100;
  const posY = Math.random() * 100;

  particle.style.left = `${posX}%`;
  particle.style.top = `${posY}%`;
  particle.style.opacity = "0";

  return {
    x: posX,
    y: posY,
  };
}

function animateParticle(particle) {
  // Initial position
  const pos = resetParticle(particle);

  // Random animation properties
  const duration = Math.random() * 10 + 10;
  const delay = Math.random() * 5;

  // Animate with GSAP-like timing
  setTimeout(() => {
    particle.style.transition = `all ${duration}s linear`;
    particle.style.opacity = Math.random() * 0.3 + 0.1;

    // Move in a slight direction
    const moveX = pos.x + (Math.random() * 20 - 10);
    const moveY = pos.y - Math.random() * 30; // Move upwards

    particle.style.left = `${moveX}%`;
    particle.style.top = `${moveY}%`;

    // Reset after animation completes
    setTimeout(() => {
      animateParticle(particle);
    }, duration * 1000);
  }, delay * 1000);
}

// Mouse interaction
document.addEventListener("mousemove", (e) => {
  // Create particles at mouse position
  const mouseX = (e.clientX / window.innerWidth) * 100;
  const mouseY = (e.clientY / window.innerHeight) * 100;

  // Create temporary particle
  const particle = document.createElement("div");
  particle.className = "particle";

  // Small size
  const size = Math.random() * 4 + 2;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;

  // Position at mouse
  particle.style.left = `${mouseX}%`;
  particle.style.top = `${mouseY}%`;
  particle.style.opacity = "0.6";

  particlesContainer.appendChild(particle);

  // Animate outward
  setTimeout(() => {
    particle.style.transition = "all 2s ease-out";
    particle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
    particle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
    particle.style.opacity = "0";

    // Remove after animation
    setTimeout(() => {
      particle.remove();
    }, 2000);
  }, 10);

  // Subtle movement of gradient spheres
  const spheres = document.querySelectorAll(".gradient-sphere");
  const moveX = (e.clientX / window.innerWidth - 0.5) * 5;
  const moveY = (e.clientY / window.innerHeight - 0.5) * 5;

  spheres.forEach((sphere) => {
    const currentTransform = getComputedStyle(sphere).transform;
    sphere.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});








// hamburger menu 
const togglerBtn = document.querySelector(".custom-toggler");
const navCollapse = document.getElementById("navbarNav");

togglerBtn.addEventListener("click", () => {
  togglerBtn.classList.toggle("active");
});

// When menu closes → remove X state
navCollapse.addEventListener("hidden.bs.collapse", () => {
  togglerBtn.classList.remove("active");
});















// Enquiry button resoponse 

 const openEnquiry = document.getElementById("openEnquiry");
  const popup = document.getElementById("enquiryPopup");
  const closeEnquiry = document.getElementById("closeEnquiry");
  const popupContent = document.querySelector(".popup-content");

  // OPEN POPUP
  openEnquiry.onclick = () => {
    popup.style.display = "flex";
    popup.classList.remove("closing");
    popupContent.classList.remove("closing");
  };

  // CLOSE POPUP WITH ANIMATION
  function closePopup() {
    popup.classList.add("closing");
    popupContent.classList.add("closing");

    setTimeout(() => {
      popup.style.display = "none";
      popup.classList.remove("closing");
      popupContent.classList.remove("closing");
    }, 300); 
  }

  closeEnquiry.onclick = closePopup;

  // CLICK OUTSIDE TO CLOSE
  window.onclick = (e) => {
    if (e.target === popup) closePopup();
  };



















const images = document.querySelectorAll(".gallery-photo");
const lightbox = document.getElementById("lightboxWrapper");
const lightboxImg = document.getElementById("lightboxImage");
const closeBtn = document.querySelector(".close-lightbox");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

// Open Lightbox
images.forEach(img => {
  img.addEventListener("click", () => {
    currentIndex = parseInt(img.dataset.index);
    showLightboxImage();
    lightbox.style.display = "flex";
  });
});

// Show Current Image
function showLightboxImage() {
  lightboxImg.src = images[currentIndex].src;
}

// Close
closeBtn.onclick = () => lightbox.style.display = "none";

// Navigation
nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  showLightboxImage();
};

prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showLightboxImage();
};

// Keyboard arrows
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") nextBtn.onclick();
  if (e.key === "ArrowLeft") prevBtn.onclick();
  if (e.key === "Escape") closeBtn.onclick();
});

// Swipe for mobile
let startX = 0;

lightbox.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

lightbox.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 40) nextBtn.onclick();    // swipe left → next
  if (endX - startX > 40) prevBtn.onclick();    // swipe right → prev
});

