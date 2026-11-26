
// =====================================
// SWABFA BAKERS WORLD
// Main JavaScript
// =====================================

const WHATSAPP_NUMBER = "2347050261651";


// WHATSAPP LINK GENERATOR

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

});


// Close menu after clicking a link

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


// Close menu when clicking outside

document.addEventListener("click", event => {

  if (
    !navLinks.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

  }

});


// =====================================
// CAKE ORDER BUTTONS
// =====================================

document.querySelectorAll(".order-link").forEach(button => {

  button.addEventListener("click", () => {

    const cake = button.dataset.cake;

    const message =
      `Hello Swabfa Bakers World!

I'm interested in ordering a ${cake}.

Please share your available sizes, designs and prices.

Thank you.`;

    window.open(
      whatsappUrl(message),
      "_blank",
      "noopener,noreferrer"
    );

  });

});


// =====================================
// ORDER FORM
// =====================================

const orderForm = document.getElementById("orderForm");

const dateInput = document.getElementById("neededDate");


// Prevent past dates from being selected

const today = new Date();

const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().slice(0, 10);

dateInput.min = localToday;


// Form submission

orderForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!orderForm.reportValidity()) {
    return;
  }

  const formData = new FormData(orderForm);

  const name = formData.get("name");
  const phone = formData.get("phone");
  const cake = formData.get("cake");
  const date = formData.get("date");
  const details = formData.get("message") || "Not specified";


  const message = `
Hello Swabfa Bakers World!

I'd like to make an order enquiry.

CUSTOMER DETAILS

Name: ${name}

Phone: ${phone}

ORDER DETAILS

Cake Type: ${cake}

Date Needed: ${date}

Additional Information:
${details}

Please let me know the price and next steps.

Thank you.
`;


  window.open(
    whatsappUrl(message),
    "_blank",
    "noopener,noreferrer"
  );

});


// =====================================
// GALLERY LIGHTBOX
// =====================================

const galleryButtons = [
  ...document.querySelectorAll(".gallery-item")
];

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

let activeImageIndex = 0;


// Display selected image

function showGalleryImage(index) {

  activeImageIndex =
    (index + galleryButtons.length) % galleryButtons.length;

  const image =
    galleryButtons[activeImageIndex].querySelector("img");

  lightboxImage.src = image.currentSrc || image.src;

  lightboxImage.alt = image.alt;

}


// Open gallery image

galleryButtons.forEach((button, index) => {

  button.addEventListener("click", () => {

    showGalleryImage(index);

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("lightboxClose").focus();

  });

});


// Close lightbox

function closeLightbox() {

  lightbox.classList.remove("open");

  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.removeAttribute("src");

  document.body.style.overflow = "";

}

document.getElementById("lightboxClose")
  .addEventListener("click", closeLightbox);


// Previous image

document.getElementById("lightboxPrev")
  .addEventListener("click", () => {

    showGalleryImage(activeImageIndex - 1);

  });


// Next image

document.getElementById("lightboxNext")
  .addEventListener("click", () => {

    showGalleryImage(activeImageIndex + 1);

  });


// Close when clicking the background

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {

    closeLightbox();

  }

});


// Keyboard navigation

document.addEventListener("keydown", event => {

  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showGalleryImage(activeImageIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showGalleryImage(activeImageIndex + 1);
  }

});


// =====================================
// TESTIMONIAL SLIDER
// =====================================

const reviews = [
  ...document.querySelectorAll(".testimonial")
];

const reviewTrack =
  document.getElementById("testimonialTrack");

const reviewCount =
  document.getElementById("reviewCount");

let currentReview = 0;


function setReview(index) {

  currentReview =
    (index + reviews.length) % reviews.length;

  reviewTrack.style.transform =
    `translateX(-${currentReview * 100}%)`;

  reviewCount.textContent =
    `${String(currentReview + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;

}


// Previous review

document.getElementById("prevReview")
  .addEventListener("click", () => {

    setReview(currentReview - 1);

  });


// Next review

document.getElementById("nextReview")
  .addEventListener("click", () => {

    setReview(currentReview + 1);

  });


// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(
  ".cake-card, .benefit, .step"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach(element => {

    element.classList.add("visible");

  });

}


// =====================================
// IMAGE ERROR FALLBACK
// =====================================

document.querySelectorAll("img").forEach(image => {

  image.addEventListener("error", () => {

    image.style.opacity = "0";

    if (image.parentElement) {

      image.parentElement.style.backgroundColor = "#eadbd3";

    }

  }, { once: true });

});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
  new Date().getFullYear();
