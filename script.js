function showSection(id) {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        sec.classList.remove('active');
    });

    // Remove active class from all nav buttons
    const navButtons = document.querySelectorAll('nav button');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show the selected section
    const activeSection = document.getElementById(id);
    if (activeSection) {
        activeSection.classList.add('active');

        // Add active class to the corresponding nav button
        const activeButton = document.querySelector(`nav button[onclick*="${id}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
    } else {
        console.warn(`Section with id "${id}" not found.`);
    }
}

// Initialize the first section as active on page load
document.addEventListener('DOMContentLoaded', function() {
    // Find the section with class 'active' or default to the first section
    const initialSection = document.querySelector('section.active') || document.querySelector('section');
    if (initialSection) {
        showSection(initialSection.id);
    }

    // Generate portfolio logo
    const portfolioLogoCanvas = document.getElementById('portfolio-logo');
    if (portfolioLogoCanvas) {
        generateLogo('Rafly Maulana Ismail', portfolioLogoCanvas);
    }

    // Handle contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            const successElem = document.getElementById('contact-success');
            const errorElem = document.getElementById('contact-error');
            const submitBtn = document.getElementById('submit-btn');

            // Clear previous error messages
            document.getElementById('name-error').textContent = '';
            document.getElementById('email-error').textContent = '';
            document.getElementById('message-error').textContent = '';
            errorElem.style.display = "none";
            successElem.style.display = "none";

            let isValid = true;

            // Validate name
            if (!name) {
                document.getElementById('name-error').textContent = 'Nama wajib diisi.';
                isValid = false;
            }

            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email) {
                document.getElementById('email-error').textContent = 'Email wajib diisi.';
                isValid = false;
            } else if (!emailRegex.test(email)) {
                document.getElementById('email-error').textContent = 'Format email tidak valid.';
                isValid = false;
            }

            // Validate message
            if (!message) {
                document.getElementById('message-error').textContent = 'Pesan wajib diisi.';
                isValid = false;
            } else if (message.length < 10) {
                document.getElementById('message-error').textContent = 'Pesan minimal 10 karakter.';
                isValid = false;
            }

            if (!isValid) {
                return;
            }

            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Mengirim...';

            // Simulate sending message (in a real app, send to server)
            setTimeout(() => {
                console.log('Pesan dikirim:', { name, email, message });

                // Show success message
                successElem.style.display = "block";

                // Reset form
                contactForm.reset();

                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Kirim Pesan';

                // Hide logo
                document.getElementById('logo-container').style.display = 'none';
            }, 2000); // Simulate 2 second delay
        });
    }

    // Logo generation based on name
    const nameInput = document.getElementById('contact-name');
    const logoContainer = document.getElementById('logo-container');
    const logoCanvas = document.getElementById('name-logo');

    if (nameInput && logoContainer && logoCanvas) {
        nameInput.addEventListener('input', function() {
            const name = nameInput.value.trim();
            if (name.length > 0) {
                generateLogo(name, logoCanvas);
                logoContainer.style.display = 'block';
            } else {
                logoContainer.style.display = 'none';
            }
        });
    }
});

// Function to generate logo based on name
function generateLogo(name, canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Generate random color
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'];
    const bgColor = colors[Math.floor(Math.random() * colors.length)];

    // Draw background circle
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, width / 2, 0, 2 * Math.PI);
    ctx.fillStyle = bgColor;
    ctx.fill();

    // Get initials
    const words = name.split(' ');
    let initials = '';
    if (words.length >= 2) {
        initials = words[0][0].toUpperCase() + words[1][0].toUpperCase();
    } else {
        initials = words[0][0].toUpperCase();
    }

    // Draw initials
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, width / 2, height / 2);
}