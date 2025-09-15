// Adjust main and assistant panes' margin based on header height
function adjustMainPane() {
  const header = document.querySelector('.header');
  const main = document.getElementById('main');
  const assistant = document.getElementById('assistant');
  const assistantTab = document.getElementById('assistant_open');
  const headerHeight = header.offsetHeight;

  // Set the margin-top of the main pane to the height of the header
  main.style.marginTop = headerHeight + 'px';
  assistant.style.marginTop = headerHeight + 'px';
  assistantTab.style.marginTop = headerHeight + 'px';
}

// Run the functions when the page loads
window.addEventListener('load', adjustMainPane);

// Adjust when the window is resized or the content inside the header changes
window.addEventListener('resize', adjustMainPane);


function setNavListener(link) {
  link.addEventListener('click', e => {
    e.preventDefault(); // Prevent default jump to section
    const targetId = link.getAttribute('href').substring(1); // Get section id
    const targetElement = document.getElementById(targetId);
     
    const mainStart = document.getElementById('main').offsetTop;
    const offsetPosition = targetElement.offsetTop - mainStart - 5;
     
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth' // Smooth scroll
    });
  });
}

// Add event listener to window scroll
window.addEventListener('scroll', () => {
  const navLinks = document.querySelectorAll('#navlinks li a');
  const sections = document.querySelectorAll('section');

  // Loop through sections and check if they are in view
  let topmostSection = null;
  sections.forEach((section, index) => {
    if (isInView(section)) {
      if (!topmostSection || section.getBoundingClientRect().top < topmostSection.getBoundingClientRect().top) {
        topmostSection = section;
      }
    }
  });

  // Add active class to corresponding link
  navLinks.forEach(link => link.classList.remove('active'));
  if (topmostSection) {
    const index = Array.prototype.indexOf.call(sections, topmostSection);
    navLinks[index].classList.add('active');
  }
});

// Helper function to check if element is in view
function isInView(element) {
  const rect = element.getBoundingClientRect();
  const mainStart = document.getElementById('main').offsetTop;
  return rect.top >= mainStart && rect.top <= window.innerHeight;
}

const formMap = {
  'termsOfEngagement': 'our terms of engagement',
  'personalDisclosure': 'our personal disclosure statement',
  'privacy': 'our privacy policy',
  'yourGoals': 'your goals',
};

let _openForm = null;
Object.defineProperty(this, 'openForm', {
  get: () => _openForm,
  set: newValue => {
    _openForm = newValue;
    laymanBtn = document.getElementById('layman');
    assistantStatus = document.getElementById('assistant_status');
    if (newValue) {
      laymanBtn.style.display = 'block';
      assistantStatus.innerText = ` about ${formMap[openForm]}`;
    } else {
      laymanBtn.style.display = 'none';
      assistantStatus.innerText = '';
    }
  }
});

function openAccordion(label) {
  // close all accordions first
  const accordionContents = document.querySelectorAll('.accordion_content');
  accordionContents.forEach(accordionContent => {
    closeAccordion(accordionContent);
  });

  // wait for animation
  setTimeout(() => {
    label.style.opacity = 0;
    const content = label.nextElementSibling;
    content.classList.add('active');

    openForm = content.querySelector('form').id;

    const mainStart = document.getElementById('main').offsetTop;
    window.scrollTo(0, content.offsetTop - mainStart - 5);
  }, 500);
}

function closeAccordion(content) {
  content.classList.remove('active');
  const label = content.previousElementSibling;
  label.style.opacity = 1;
  openForm = null;
}

function closeAssistant() {
  const assistant = document.getElementById('assistant');
  const assistantTab = document.getElementById('assistant_open');
  assistant.style.maxWidth = 0;
  assistant.style.opacity = 0;
  assistant.style.zIndex = 0;
  assistantTab.style.maxWidth = '1.5rem';
  assistantTab.style.opacity = 1;
  assistantTab.style.zIndex = 6;
  assistantTab.style.cursor = 'pointer';
}

function openAssistant() {
  const assistant = document.getElementById('assistant');
  const assistantTab = document.getElementById('assistant_open');
  assistant.style.maxWidth = '20rem';
  assistant.style.opacity = 0.9;
  assistant.style.zIndex = 6;
  assistantTab.style.maxWidth = 0;
  assistantTab.style.opacity = 0;
  assistantTab.style.zIndex = 0;
  assistantTab.style.cursor = 'none';
}

// Ensure button is disabled until all required fields are filled
function addFormValidation(formId) {
  form = document.getElementById(formId);
  const submitButton = form.nextElementSibling.firstElementChild;

  function checkFormValidity() {
    // Check if all required fields in the form are filled out
    submitButton.disabled = !form.checkValidity();
  }

  // Add input event listeners to all form fields
  const inputs = form.querySelectorAll('input');
  inputs.forEach(input => {
    input.addEventListener('input', checkFormValidity);
  });
}

// Signature pad
let canvas;

function resizeCanvas() {
  const ratio = Math.max(window.devicePixelRatio || 1, 1);
  canvas.width = canvas.offsetWidth * ratio;
  canvas.height = canvas.offsetHeight * ratio;
  canvas.getContext("2d").scale(ratio, ratio);
}

document.addEventListener('DOMContentLoaded', () => {
  setNavListener(document.getElementById('submit')); // initialise this

  canvas = document.getElementById("signature-pad");

  const signaturePad = new SignaturePad(canvas, {
    backgroundColor: getComputedStyle(document.body).getPropertyValue('--white')
  });

  document.getElementById("clear").addEventListener('click', function(){
    signaturePad.clear();
  })

  window.onresize = resizeCanvas;
  resizeCanvas();
  signaturePad.clear();
});

