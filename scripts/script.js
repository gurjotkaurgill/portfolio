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

const contactForm = document.getElementById('contact-form');
const thankYouMessage = document.getElementById('thankyou-message');
const warningMessage = document.getElementById('warning-message');

window.onload = function() {
  thankYouMessage.classList.add('hidden');
  warningMessage.classList.add('hidden');
};

/*contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.classList.remove('hidden');
    contactForm.reset();

    // Hide the message after 5 seconds
    setTimeout(() => {
        formMessage.classList.add('hidden');
    }, 5000);
});*/

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', async function (event) {
    event.preventDefault(); // prevent the default form submit + redirect

    const form = event.target;
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const contactInfoMissing = (email === "" && phone === "");

    // Update hidden field to see in email
    form.contact_info_missing.value = contactInfoMissing ? "Yes" : "No";

    // Show user message if needed
    if (contactInfoMissing) {
        warningMessage.classList.remove('hidden');
        setTimeout(() => {
            warningMessage.classList.add('hidden');
        }, 10000);
    } else {
        warningMessage.classList.add('hidden');
    }

    // Prepare data to send
    const formData = new FormData(form);

    // Send to Formsubmit directly via fetch
    await fetch("https://formsubmit.co/ajax/gurjotgill2308@gmail.com", {
        method: "POST",
        headers: { 'Accept': 'application/json' },
        body: formData
    })
        .then(response => {
            if (response.ok) {
                form.reset();
                // Show thank you message
                thankYouMessage.classList.remove('hidden');
                setTimeout(() => {
                    thankYouMessage.classList.add('hidden');
                }, 10000);
            } else {
                alert("There was an error submitting the form.");
            }
        })
        .catch(error => {
            alert("Something went wrong.");
            console.error(error);
        });
});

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