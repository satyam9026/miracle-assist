     // Mobile Menu Toggle
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Close menu when a link is clicked
            const navLinks = navMenu.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                });
            });
        }

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Update active nav link
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-menu a');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });

        // Hero Image Slider
        const slides = document.querySelectorAll(".finance-slide");
        const indicators = document.querySelectorAll(".finance-indicator");
        let current = 0;
        const total = slides.length;

        function showSlide(index) {
            slides.forEach((s, i) => s.classList.toggle("active", i === index));
            indicators.forEach((dot, i) => dot.classList.toggle("active", i === index));
        }

        document.getElementById("financeNextBtn").addEventListener("click", () => {
            current = (current + 1) % total;
            showSlide(current);
        });

        document.getElementById("financePrevBtn").addEventListener("click", () => {
            current = (current - 1 + total) % total;
            showSlide(current);
        });

        indicators.forEach((dot, i) => {
            dot.addEventListener("click", () => {
                current = i;
                showSlide(current);
            });
        });

        // Auto slide every 6 seconds
        setInterval(() => {
            current = (current + 1) % total;
            showSlide(current);
        }, 6000);

        // Testimonials Slider
        const testimonialsWrapper = document.getElementById('testimonialsWrapper');
        const testimonialDots = document.querySelectorAll('.testimonial-dot');
        
        let currentTestimonial = 0;
        const totalTestimonials = testimonialsWrapper.children.length;
        
        function showTestimonial(index) {
            testimonialsWrapper.style.transform = `translateX(-${index * 100}%)`;
            
            // Update active dot
            testimonialDots.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
            
            currentTestimonial = index;
        }
        
        // Add click events to dots
        testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showTestimonial(index);
            });
        });
        
        // Auto-advance testimonials
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
            showTestimonial(currentTestimonial);
        }, 5000);

        // Contact Form Validation
        const contactForm = document.getElementById('contactForm');

        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const phone = document.getElementById('phone').value.trim();
                const subject = document.getElementById('subject').value.trim();
                const message = document.getElementById('message').value.trim();

                // Basic validation
                if (!name || !email || !phone || !subject || !message) {
                    alert('Please fill in all fields');
                    return;
                }

                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address');
                    return;
                }

                // Phone validation (basic)
                const phoneRegex = /^[0-9]{10,}$/;
                if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
                    alert('Please enter a valid phone number');
                    return;
                }

                // If validation passes
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            });
        }