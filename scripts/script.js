// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Project filtering
const techFilters = document.querySelectorAll('.tech-filter');
const projectCards = document.querySelectorAll('.project-card');

techFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        // Update active filter
        techFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');

        const tech = filter.getAttribute('data-tech');

        // Show/hide projects based on filter
        projectCards.forEach(card => {
            if (tech === 'all') {
                card.classList.add('show');
            } else {
                if (card.getAttribute('data-category') === tech) {
                    card.classList.add('show');
                } else {
                    card.classList.remove('show');
                }
            }
        });

        const projectsAnchor = document.getElementById('projects-anchor');
        if (projectsAnchor) {
            projectsAnchor.classList.remove('hidden');
            projectsAnchor.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
});

// Contact form submission
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

/*contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.classList.remove('hidden');
    contactForm.reset();

    // Hide the message after 5 seconds
    setTimeout(() => {
        formMessage.classList.add('hidden');
    }, 5000);
});*/

function handleFormSubmit(event) {
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const contactInfoMissing = (email === "" && phone === "");
    const warningEl = document.getElementById("warning-message");
    const thankyouEl = document.getElementById("thankyou-message");

    // Always send the form, just flag the issue
    document.getElementById("contact_info_missing").value = contactInfoMissing ? "Yes" : "No";

    // Show warning if needed
    if (contactInfoMissing) {
        warningEl.classList.remove("hidden");
    } else {
        warningEl.classList.add("hidden");
    }

    // Delay form submission to allow inline message to show
    event.preventDefault();

    const form = event.target;

    // Create a temporary form element to send without reloading
    const formData = new FormData(form);

    fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            form.reset();
            thankyouEl.classList.remove("hidden");
            warningEl.classList.add("hidden");
        } else {
            alert("Oops! Something went wrong.");
        }
    });

    return false; // prevent default
}

/*
// Resume download functionality
document.getElementById('download-pdf').addEventListener('click', function(e) {
    e.preventDefault();
    alert('PDF resume download would start.');
});
 
document.getElementById('download-word').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Word resume download would start.');
});
*/

// Add active class to nav links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Dropdown toggle for resume download
const dropdownBtn = document.getElementById('download-dropdown-btn');
const dropdown = dropdownBtn.parentElement;
const dropdownContent = document.getElementById('download-dropdown-content');

dropdownBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    dropdown.classList.toggle('show');
});

// Hide dropdown when clicking outside
document.addEventListener('click', function (e) {
    if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
    }
});

// Prevent dropdown from closing when clicking inside
dropdownContent.addEventListener('click', function (e) {
    e.stopPropagation();
});