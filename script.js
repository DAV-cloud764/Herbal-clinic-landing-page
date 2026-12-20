// ═══════════════════════════════════════════════════════════════════════
// PREMIUM HERBAL CLINIC - ENHANCED INTERACTIONS
// ═══════════════════════════════════════════════════════════════════════

// NAVBAR SCROLL BEHAVIOR
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  // Add scrolled class for styling changes
  if (scrollTop > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// HAMBURGER MENU
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');
  navLinks.classList.toggle('active');

  if (navLinks.classList.contains('active')) {
    hamburger.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  }
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    navLinks.classList.remove('active');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Handle window resize to reset menu on desktop
window.addEventListener('resize', () => {
  const navLinks = document.querySelector('.nav-links');
  if (window.innerWidth > 1024) {
    navLinks.classList.remove('active');
  }
});

// ═══════════════════════════════════════════════════════════════════════
// IMAGE CAROUSEL - ABOUT SECTION
// ═══════════════════════════════════════════════════════════════════════
const images = document.querySelectorAll('.image-carousel img');
const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');
let currentIndex = 0;

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.toggle('active', i === index);
  });
}

if (leftArrow && rightArrow) {
  leftArrow.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });

  rightArrow.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });
}

// ═══════════════════════════════════════════════════════════════════════
// INTERSECTION OBSERVER - SCROLL ANIMATIONS
// ═══════════════════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // Observe service boxes
  document.querySelectorAll(".service-box").forEach(box => {
    observer.observe(box);
  });
});

// ═══════════════════════════════════════════════════════════════════════
// PRIMARY CALL-TO-ACTION FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════

function callNow() {
  window.location.href = "tel:+255620196710";
}

function bookAppointment() {
  document.querySelector('.appointment-booking').scrollIntoView({ behavior: 'smooth' });
}

function bookConsultation() {
  document.querySelector('.appointment-booking').scrollIntoView({ behavior: 'smooth' });
}

function scrollToDave() {
  document.getElementById('product').scrollIntoView({ behavior: 'smooth' });
}



// ═══════════════════════════════════════════════════════════════════════
// COUNTER ANIMATION - HIGHLIGHTS SECTION
// ═══════════════════════════════════════════════════════════════════════

document.addEventListener("DOMContentLoaded", () => {
  const highlightsSection = document.querySelector('.highlights');
  const counters = [
    { element: document.getElementById('highlight-h2-1'), target: 5000, suffix: '+' },
    { element: document.getElementById('highlight-h2-2'), target: 15, suffix: '+' },
    { element: document.getElementById('highlight-h2-3'), target: 100, suffix: '%' },
    { element: document.getElementById('highlight-h2-4'), target: 50, suffix: '+' }
  ];

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counters.forEach(counter => {
          if (counter.element) {
            animateCounter(counter.element, counter.target, counter.suffix);
          }
        });
      }
    });
  }, { threshold: 0.5 });

  if (highlightsSection) {
    observer.observe(highlightsSection);
  }

  function animateCounter(element, target, suffix) {
    let current = 0;
    const increment = target / 120;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current) + suffix;
    }, 16);
  }
});

// ═══════════════════════════════════════════════════════════════════════
// FORMSPREE JSON SUBMISSION HANDLER
// ═══════════════════════════════════════════════════════════════════════

// Function to convert form data to JSON
function formToJSON(form) {
  const formData = new FormData(form);
  const data = {};

  // Handle regular form fields
  for (let [key, value] of formData.entries()) {
    data[key] = value;
  }

  // Handle additional fields that might not be in FormData
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    if (input.name && input.value) {
      data[input.name] = input.value;
    } else if (input.id && input.value && !data[input.id]) {
      // Use id as fallback if name is not present
      data[input.id] = input.value;
    }
  });

  return data;
}

// Function to submit form data as JSON to Formspree
async function submitToFormspree(form, formData) {
  const response = await fetch(form.action, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// ═══════════════════════════════════════════════════════════════════════
// CONTACT FORM VALIDATION & SUBMISSION
// ═══════════════════════════════════════════════════════════════════════

(function () {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');

  if (form && note) {
    function showMessage(text, ok) {
      note.textContent = text;
      note.style.color = ok ? '#2d5a3f' : '#d32f2f';
      note.style.fontWeight = '600';
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      note.textContent = '';

      const name = form.name?.value?.trim() || form.querySelector('#name')?.value?.trim();
      const email = form.email?.value?.trim() || form.querySelector('#email')?.value?.trim();
      const subject = form.subject?.value?.trim() || form.querySelector('#subject')?.value?.trim();
      const message = form.message?.value?.trim() || form.querySelector('#message')?.value?.trim();
      const phone = form.phone?.value?.trim() || form.querySelector('#phone')?.value?.trim();

      if (!name || !email || !subject || !message) {
        showMessage('Please complete all required fields marked with *', false);
        return;
      }

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        showMessage('Please enter a valid email address', false);
        return;
      }

      showMessage('Sending message...', true);

      try {
        // Convert form data to JSON
        const formData = formToJSON(form);

        // Submit to Formspree
        await submitToFormspree(form, formData);

        showMessage('Your message has been sent successfully! Thank you for contacting us.', true);
        form.reset();
      } catch (error) {
        console.error('Form submission error:', error);
        showMessage('There was an error sending your message. Please try again.', false);
      }
    });
  }
}());



// ═══════════════════════════════════════════════════════════════════════
// APPOINTMENT FORM SUBMISSION
// ═══════════════════════════════════════════════════════════════════════

(function () {
  const appointmentForm = document.querySelector('.appointment-form');

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Get form elements
      const nameInput = this.querySelector('#full-name');
      const emailInput = this.querySelector('#email');
      const phoneInput = this.querySelector('#phone');
      const serviceInput = this.querySelector('#service');
      const dateInput = this.querySelector('#date');
      const timeInput = this.querySelector('#time');
      const additionalInfoInput = this.querySelector('#additional-info');

      // Validate required fields
      const name = nameInput?.value?.trim();
      const email = emailInput?.value?.trim();
      const phone = phoneInput?.value?.trim();
      const service = serviceInput?.value?.trim();
      const date = dateInput?.value?.trim();
      const time = timeInput?.value?.trim();

      if (!name || !email || !phone || !service || !date || !time) {
        alert('Please fill in all required fields.');
        return;
      }

      // Validate email
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Show loading state
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Booking...';
      submitBtn.disabled = true;

      try {
        // Convert form data to JSON
        const formData = formToJSON(this);

        // Submit to Formspree
        await submitToFormspree(this, formData);

        alert('Your appointment has been booked successfully! We will contact you within 24 hours to confirm.');
        this.reset();
      } catch (error) {
        console.error('Appointment booking error:', error);
        alert('There was an error booking your appointment. Please try again or contact us directly.');
      } finally {
        // Restore button state
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }
}());

// ═══════════════════════════════════════════════════════════════════════
// CSS ANIMATION KEYFRAMES (Dynamically added)
// ═══════════════════════════════════════════════════════════════════════

const animationStyle = document.createElement('style');
animationStyle.textContent = `
  @keyframes fadeOut {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-20px);
    }
  }
`;
document.head.appendChild(animationStyle);

// ═══════════════════════════════════════════════════════════════════════
// INTERNATIONALIZATION (i18n) SYSTEM
// ═══════════════════════════════════════════════════════════════════════

// Translation data
const translations = {
  en: {
    // Navigation
    'nav-home': 'Home',
    'nav-about': 'About',
    'nav-services': 'Services',
    'nav-products': 'Products',
    'nav-testimonials': 'Testimonials',
    'nav-contact': 'Contact',

    // Buttons
    'btn-call-now': 'Call Now',
    'btn-book-appointment': 'Book Appointment',
    'btn-book-consultation': 'Book Consultation',
    'btn-explore-products': 'Explore Products',
    'btn-book-appointment-submit': 'Book Appointment',
    'btn-send-message': 'Send Message',

    // Hero Section
    'hero-subtitle': 'Natural Healing Solutions',
    'hero-title': 'Welcome to Natural Herbal<br>Clinic',
    'hero-description': 'Traditional African herbal medicine meets modern wellness.<br />Experience natural healing for a healthier life.',

    // Features
    'feature-natural': '100% Natural',
    'feature-expert': 'Expert Herbalists',
    'feature-proven': 'Proven Results',

    // About Section
    'about-label': 'About us',
    'about-title': 'Your Partner in Natural Health',
    'about-description': 'At Natural Herbal Clinic, we blend traditional African herbal wisdom with modern wellness practices to provide holistic healing solutions.',

    // Services Section
    'services-label': 'Our Services',
    'services-title': 'Natural Healing Solutions',
    'services-intro': 'Discover our comprehensive range of herbal treatments and wellness services.',

    // Testimonials
    'testimonials-title': 'Testimonials',
    'testimonials-subtitle': 'What Our Clients Say',
    'testimonials-description': 'Real stories from people who have experienced natural healing.',

    // Appointment Booking
    'appointment-title': 'Book Appointment',
    'appointment-heading': 'Schedule Your Consultation',
    'appointment-description': 'Take the first step towards natural healing. Book your personalized consultation today.',
    'appointment-confirmation': "We'll contact you within 24 hours to confirm your appointment.",

    // Form Labels
    'form-label-name': 'Full Name',
    'form-label-email': 'Email',
    'form-label-phone': 'Phone Number',
    'form-label-service': 'Service',
    'form-label-date': 'Date',
    'form-label-time': 'Time',
    'form-label-additional': 'Additional Information',

    // Form Placeholders
    'form-placeholder-name': 'Enter your full name',
    'form-placeholder-email': 'your@email.com',
    'form-placeholder-phone': '+255 XXX XXX XXX',
    'form-placeholder-time': 'Select time',
    'form-placeholder-additional': 'Additional Information',

    // Contact Section
    'contact-prelink': 'Get In Touch',
    'contact-title': 'Contact Us',
    'contact-lead': 'Have questions? We are here to help you on your journey to natural wellness.',
    'visit-title': 'Visit Our Clinic',

    // Contact Form
    'form-title': 'Send Us a Message',
    'form-subtitle': 'Fill the form below and we will reply as soon as possible.',
    'contact-form-name': 'Name',
    'contact-form-email': 'Email',
    'contact-form-phone': 'Phone',
    'contact-form-subject': 'Subject',
    'contact-form-message': 'Message',
    'contact-form-name-placeholder': 'Full name',
    'contact-form-email-placeholder': 'you@example.com',
    'contact-form-phone-placeholder': '+255 xxx xxx xxx',
    'contact-form-subject-placeholder': 'Reason for contact',
    'contact-form-message-placeholder': 'Write your message here'
  },

  sw: {
    // Navigation
    'nav-home': 'Nyumbani',
    'nav-about': 'Kutuhusu',
    'nav-services': 'Huduma',
    'nav-products': 'Bidhaa',
    'nav-testimonials': 'Ushuhuda',
    'nav-contact': 'Wasiliana',

    // Buttons
    'btn-call-now': 'Piga Simu',
    'btn-book-appointment': 'Ratibu Miadi',
    'btn-book-consultation': 'Ratibu Ushauri',
    'btn-explore-products': 'Chunguza Bidhaa',
    'btn-book-appointment-submit': 'Ratibu Miadi',
    'btn-send-message': 'Tuma Ujumbe',

    // Hero Section
    'hero-subtitle': 'Suluhisho za Uponyaji wa Asili',
    'hero-title': 'Karibu Natural Herbal<br>Clinic',
    'hero-description': 'Dawa za asili za Kiafrika zinakutana na ustawi wa kisasa.<br />Furahia uponyaji wa asili kwa maisha yenye afya zaidi.',

    // Features
    'feature-natural': '100% ya Asili',
    'feature-expert': 'Wataalamu wa Mimea',
    'feature-proven': 'Matokeo ya Uhakika',

    // About Section
    'about-label': 'Kutuhusu',
    'about-title': 'Mshirika Wako katika Afya ya Asili',
    'about-description': 'Katika Natural Herbal Clinic, tunachanganya hekima za jadi za mimea ya Kiafrika na mazoea ya kisasa ya ustawi ili kutoa suluhisho za uponyaji wa jumla.',

    // Services Section
    'services-label': 'Huduma Zetu',
    'services-title': 'Suluhisho za Uponyaji wa Asili',
    'services-intro': 'Gundua mfumo wetu mkuu wa matibabu ya mimea na huduma za ustawi.',

    // Testimonials
    'testimonials-title': 'Ushuhuda',
    'testimonials-subtitle': 'Wateja Wetu Wanasema Nini',
    'testimonials-description': 'Hadithi za kweli kutoka kwa watu waliopata uponyaji wa asili.',

    // Appointment Booking
    'appointment-title': 'Ratibu Miadi',
    'appointment-heading': 'Panga Ushauri Wako',
    'appointment-description': 'Chukua hatua ya kwanza kuelekea uponyaji wa asili. Ratibu ushauri wako wa kibinafsi leo.',
    'appointment-confirmation': 'Tutawasiliana nawe ndani ya masaa 24 ili kuthibitisha miadi yako.',

    // Form Labels
    'form-label-name': 'Jina Kamili',
    'form-label-email': 'Barua Pepe',
    'form-label-phone': 'Nambari ya Simu',
    'form-label-service': 'Huduma',
    'form-label-date': 'Tarehe',
    'form-label-time': 'Muda',
    'form-label-additional': 'Maelezo ya Ziada',

    // Form Placeholders
    'form-placeholder-name': 'Ingiza jina lako kamili',
    'form-placeholder-email': 'barua@pepe.com',
    'form-placeholder-phone': '+255 XXX XXX XXX',
    'form-placeholder-time': 'Chagua muda',
    'form-placeholder-additional': 'Maelezo ya Ziada',

    // Contact Section
    'contact-prelink': 'Wasiliana',
    'contact-title': 'Wasiliana Nasi',
    'contact-lead': 'Una maswali? Tuko hapa kukusaidia katika safari yako ya ustawi wa asili.',
    'visit-title': 'Tembelea Kliniki Yetu',

    // Contact Form
    'form-title': 'Tutumie Ujumbe',
    'form-subtitle': 'Jaza fomu iliyo hapa chini na tutajibu haraka iwezekanavyo.',
    'contact-form-name': 'Jina',
    'contact-form-email': 'Barua Pepe',
    'contact-form-phone': 'Simu',
    'contact-form-subject': 'Mada',
    'contact-form-message': 'Ujumbe',
    'contact-form-name-placeholder': 'Jina kamili',
    'contact-form-email-placeholder': 'wewe@mfano.com',
    'contact-form-phone-placeholder': '+255 xxx xxx xxx',
    'contact-form-subject-placeholder': 'Sababu ya kuwasiliana',
    'contact-form-message-placeholder': 'Andika ujumbe wako hapa'
  }
};

// Current language state
let currentLanguage = localStorage.getItem('preferred-language') || 'en';

// Initialize language system
function initializeI18n() {
  // Set initial language buttons state
  updateLanguageButtons();

  // Apply saved language
  translatePage(currentLanguage);

  // Add event listeners to language buttons
  document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', function() {
      const newLang = this.getAttribute('data-lang');
      switchLanguage(newLang);
    });
  });
}

// Update language button states
function updateLanguageButtons() {
  document.querySelectorAll('.lang-btn').forEach(button => {
    if (button.getAttribute('data-lang') === currentLanguage) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}

// Switch language function
function switchLanguage(lang) {
  if (lang !== currentLanguage && translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('preferred-language', lang);
    updateLanguageButtons();
    translatePage(lang);
  }
}

// Translate page content
function translatePage(lang) {
  const langData = translations[lang];

  // Translate elements with data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (langData[key]) {
      element.innerHTML = langData[key];
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (langData[key]) {
      element.setAttribute('placeholder', langData[key]);
    }
  });
}

// Initialize i18n system when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Wait a bit to ensure all elements are rendered
  setTimeout(() => {
    initializeI18n();
  }, 100);
});

// ═══════════════════════════════════════════════════════════════════════
// FORM HANDLING (FORMSPREE ONLY)
// ═══════════════════════════════════════════════════════════════════════
function showToast(message, type = 'success') {
  let existingToast = document.querySelector('.toast-notification');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification toast-' + type;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = (type === 'success' ? '✅ ' : '❌ ') + message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-hide');
    setTimeout(() => toast.remove(), 400); // Wait for exit animation
  }, 4000);
}

// ═══════════════════════════════════════════════════════════════════════
// UNIFIED FORM SUBMISSION HANDLER
// Handles all three forms: Order, Appointment, Contact
// Implements submission to Formspree with proper validation
// ═══════════════════════════════════════════════════════════════════════

document.querySelectorAll('form[action^="https://formspree.io"]').forEach(form => {
  form.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Step 1: Validate form using native HTML5 validation
    if (!form.checkValidity()) {
      console.warn('[Form] Validation failed - missing required fields');
      form.reportValidity();
      return;
    }

    console.log('[Form] Submission started', { formId: form.id, formAction: form.action });

    // Step 2: Disable submit button and show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Sending...';
    submitBtn.disabled = true;

    // Step 3: Extract form data
    const formData = new FormData(form);

    try {
      // Step 4: Execute submission to Formspree
      console.log('[Submission] Sending to Formspree...');

      const formspreeResponse = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      // Step 5: Check if Formspree succeeded
      if (!formspreeResponse.ok) {
        console.error('[Formspree] Request failed', { status: formspreeResponse.status });
        showToast('❌ Submission failed. Please try again.', 'error');
        return;
      }

      console.log('[Formspree] Successfully sent', { status: formspreeResponse.status });

      // Step 6: Succeeded - show success message
      showToast('✅ Your message has been sent successfully.');

      // Step 7: Reset form to initial state
      form.reset();
      console.log('[Form] Reset to initial state');

    } catch (err) {
      console.error('[Submission] Error during form submission:', err);
      showToast('❌ Something went wrong. Please try again.', 'error');

    } finally {
      // Always restore button state
      submitBtn.innerText = originalText;
      submitBtn.disabled = false;
      console.log('[Form] Button restored to initial state');
    }
  });
});


/* =========================================================
   HERBAL KNOWLEDGE CENTRE
   Interactive Educational Guides
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Get HTML elements

    const guideDialog = document.getElementById(
        "wellnessGuideDialog"
    );

    const guideTitle = document.getElementById(
        "wellnessGuideTitle"
    );

    const guideCategory = document.getElementById(
        "wellnessGuideCategory"
    );

    const guideContent = document.getElementById(
        "wellnessGuideContent"
    );


    // Stop initialization if required HTML is missing

    if (
        !guideDialog ||
        !guideTitle ||
        !guideCategory ||
        !guideContent
    ) {
        console.error("Knowledge Centre dialog elements not found.");
        return;
    }


    // 2. Educational content database

    const guides = {

        ingredients: {

            category: "HERBAL KNOWLEDGE",

            title: "Understanding Herbal Ingredients",

            introduction:
                "Herbal ingredients come from different parts of plants, including leaves, roots, flowers, seeds and bark. Understanding these ingredients helps consumers make informed decisions.",

            sections: [

                {
                    heading: "Traditional Uses",

                    content:
                        "Many plants have a long history of traditional use in different cultures. Traditional knowledge provides historical context, but it does not automatically establish that an ingredient treats or cures a medical condition."
                },

                {
                    heading: "Understanding Plant Names",

                    content:
                        "Herbs may have different common names depending on the region. Botanical names help identify plants more precisely and reduce confusion between different species."
                },

                {
                    heading: "Ingredient Quality",

                    content:
                        "Ingredient quality can depend on correct plant identification, sourcing, processing, storage and contamination controls."
                },

                {
                    heading: "What Should You Ask?",

                    content:
                        "Ask about the ingredients in a product, their intended purpose, available scientific evidence and possible precautions before using them."
                }

            ]

        },


        products: {

            category: "PRODUCT EDUCATION",

            title: "Understanding Herbal Products",

            introduction:
                "Herbal products come in different forms, including oils, powders, teas, capsules and liquid preparations. Understanding product information is important before making a purchasing decision.",

            sections: [

                {
                    heading: "Read Product Labels",

                    content:
                        "Check the ingredient list, product description, directions, warnings and storage instructions."
                },

                {
                    heading: "Check Expiry Information",

                    content:
                        "Review the manufacturing details, batch information and expiry date before purchasing or using a product."
                },

                {
                    heading: "Understand Product Quality",

                    content:
                        "Look for information about the manufacturer, responsible supplier and applicable product registration or authorization."
                },

                {
                    heading: "Ask Questions Before Buying",

                    content:
                        "Contact the supplier when product information is unclear. Do not assume that every natural product is suitable for every individual."
                }

            ]

        },


        wellness: {

            category: "DAILY WELLNESS",

            title: "Everyday Wellness Habits",

            introduction:
                "Everyday lifestyle choices can contribute to general wellbeing. Developing healthy routines requires consistency and an understanding of your individual needs.",

            sections: [

                {
                    heading: "Balanced Nutrition",

                    content:
                        "A varied diet containing vegetables, fruits, whole grains and appropriate sources of protein helps support general nutritional needs."
                },

                {
                    heading: "Stay Hydrated",

                    content:
                        "Drinking enough fluids throughout the day supports normal body functions. Individual fluid requirements can vary depending on activity, climate and health conditions."
                },

                {
                    heading: "Quality Sleep",

                    content:
                        "Maintaining a consistent sleeping routine and a comfortable sleeping environment can help support healthy sleep habits."
                },

                {
                    heading: "Physical Activity",

                    content:
                        "Regular physical activity appropriate to your abilities can contribute to general health and wellbeing."
                }

            ]

        },


        safety: {

            category: "SAFETY FIRST",

            title: "Responsible Herbal Use",

            introduction:
                "Natural products can contain biologically active substances. Responsible use requires understanding possible side effects, precautions and interactions with medicines.",

            sections: [

                {
                    heading: "Natural Does Not Always Mean Safe",

                    content:
                        "Some herbal products can cause side effects or allergic reactions. Their safety depends on the ingredients, quantity, preparation and individual circumstances."
                },

                {
                    heading: "Possible Medicine Interactions",

                    content:
                        "Certain herbal ingredients can interact with prescription medicines and other supplements. Inform your healthcare professional about everything you are using."
                },

                {
                    heading: "When Extra Care Is Necessary",

                    content:
                        "People who are pregnant, breastfeeding, preparing for surgery or managing existing medical conditions should seek appropriate professional advice before using herbal products."
                },

                {
                    heading: "Do Not Replace Medical Treatment",

                    content:
                        "Do not stop or change prescribed medication because of information found in educational articles or product advertisements. Discuss treatment decisions with a qualified healthcare professional."
                }

            ]

        }

    };


    // 3. Create article content dynamically

    function displayGuide(guide) {

        guideCategory.textContent = guide.category;

        guideTitle.textContent = guide.title;

        // Remove content from the previous article

        guideContent.replaceChildren();


        // Add article introduction

        const introduction = document.createElement("p");

        introduction.className = "guide-introduction";

        introduction.textContent = guide.introduction;

        guideContent.appendChild(introduction);


        // Add article sections

        guide.sections.forEach(function (item) {

            const section = document.createElement("section");

            section.className = "guide-content-section";


            const heading = document.createElement("h4");

            heading.textContent = item.heading;


            const paragraph = document.createElement("p");

            paragraph.textContent = item.content;


            section.appendChild(heading);

            section.appendChild(paragraph);


            guideContent.appendChild(section);

        });


        // Add educational disclaimer

        const disclaimer = document.createElement("p");

        disclaimer.className = "guide-disclaimer";

        disclaimer.textContent =
            "This article is for educational purposes only. It does not provide a diagnosis or personal treatment advice.";


        guideContent.appendChild(disclaimer);

    }


    // 4. Listen for Read Guide button clicks

    const guideButtons = document.querySelectorAll(
        ".read-guide-btn[data-guide]"
    );


    guideButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const guideKey = button.dataset.guide;

            const selectedGuide = guides[guideKey];


            if (!selectedGuide) {

                console.error(
                    "Educational guide not found:",
                    guideKey
                );

                return;

            }


            displayGuide(selectedGuide);

            guideDialog.showModal();

        });

    });


    // 5. Close dialog using the close button

    const closeButton = guideDialog.querySelector(
        ".wellness-dialog__close"
    );


    if (closeButton) {

        closeButton.addEventListener("click", function () {

            guideDialog.close();

        });

    }


    // 6. Close dialog when clicking outside article content

    guideDialog.addEventListener("click", function (event) {

        if (event.target === guideDialog) {

            guideDialog.close();

        }

    });


    // 7. Close dialog when navigating to appointment form

    const appointmentLink = document.getElementById(
        "wellnessGuideAppointmentLink"
    );


    if (appointmentLink) {

        appointmentLink.addEventListener("click", function () {

            guideDialog.close();

        });

    }


    console.log("Herbal Knowledge Centre initialized successfully.");

});


/* =========================================================
   WELLNESS ENQUIRY FORM
   Formspree AJAX Submission
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const enquiryForm = document.getElementById(
        "wellnessEnquiryForm"
    );

    const statusMessage = document.getElementById(
        "wellnessEnquiryStatus"
    );


    if (!enquiryForm || !statusMessage) {

        console.warn("Wellness enquiry form not found.");

        return;

    }


    enquiryForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        const submitButton = enquiryForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.innerHTML;


        // Show loading state

        submitButton.disabled = true;

        submitButton.innerHTML = "Sending...";

        statusMessage.textContent = "Sending your enquiry...";

        statusMessage.style.color = "#547A50";


        try {

            const response = await fetch(enquiryForm.action, {

                method: "POST",

                body: new FormData(enquiryForm),

                headers: {

                    Accept: "application/json"

                }

            });


            if (response.ok) {

                statusMessage.textContent =
                    "Your enquiry was successfully sent! Our team will get back to you.";

                statusMessage.style.color = "#2D7A45";

                enquiryForm.reset();


            } else {

                statusMessage.textContent =
                    "Unable to send your enquiry. Please check your information and try again.";

                statusMessage.style.color = "#D32F2F";

            }


        } catch (error) {

            console.error("Enquiry submission error:", error);

            statusMessage.textContent =
                "A connection error occurred. Please try again.";

            statusMessage.style.color = "#D32F2F";


        } finally {

            submitButton.disabled = false;

            submitButton.innerHTML = originalText;

        }

    });

});

