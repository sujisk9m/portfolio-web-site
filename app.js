document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Profile Photo Carousel
    // ----------------------------------------------------
    const photos = [
        'assets/img11.jpeg',
        'assets/img12.jpeg',
        'assets/img13.jpeg',
        'assets/img14.jpeg'
    ];
    
    let currentPhotoIndex = 0;
    const profileImg = document.getElementById('profile-carousel');
    
    // Change photo every 3 seconds
    setInterval(() => {
        // Start fade out transition (set in CSS: 0.5s)
        profileImg.style.opacity = '0';
        
        // Wait for fade out to complete before changing src
        setTimeout(() => {
            currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
            profileImg.src = photos[currentPhotoIndex];
            
            // Fade back in
            profileImg.style.opacity = '1';
        }, 500); 
        
    }, 3000); 

    // ----------------------------------------------------
    // Mobile Menu Toggle
    // ----------------------------------------------------
    const hamburger = document.querySelector('.hamburger');
    const navUl = document.querySelector('.navbar ul');
    const navLinks = document.querySelectorAll('.navbar a');

    if (hamburger && navUl) {
        hamburger.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navUl.classList.remove('active');
            });
        });
    }

    // ----------------------------------------------------
    // Scroll Animations (Intersection Observer)
    // ----------------------------------------------------
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it comes fully in view
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');
                // Optional: Stop observing once animated if we don't want it to hide again
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden-animate');
    hiddenElements.forEach((el) => animateObserver.observe(el));

    // ----------------------------------------------------
    // Contact Form AJAX Submission
    // ----------------------------------------------------
    const contactForm = document.getElementById('ajax-contact-form');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            
            fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    contactForm.style.display = 'none';
                    formSuccess.style.display = 'block';
                } else {
                    alert("Oops! There was a problem submitting your form");
                }
            }).catch(error => {
                alert("Oops! There was a problem submitting your form");
            });
        });
    }

});

const form = document.getElementById("contact-form");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("visitor-name").value;
    const email = document.getElementById("visitor-email").value;
    const message = document.getElementById("visitor-message").value;

    try {

        const response = await fetch("http://localhost:5000/api/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })
        });

        const data = await response.json();

        if (data.success) {

            document.getElementById("form-success").style.display = "block";

            form.reset();

        } else {

            alert("Failed to send message");
        }

    } catch (error) {

        console.log(error);

        alert("Server Error");
    }
});