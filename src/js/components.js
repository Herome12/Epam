document.addEventListener('DOMContentLoaded', async () => {

    // ================== GLOBAL VARIABLES ==================
    let allNewsData = [];
    let allToursData = [];
    let toursToShow = 6; // Initially show 6 tours (2 rows)
    const siteData = await getSiteData();
    allNewsData = siteData.newsData || [];
    allToursData = siteData.featuredToursData || [];

    // Get DOM Elements
    const popularDestinationsContainer = document.getElementById('popular-destinations-container');
    const toursContainer = document.getElementById('featured-tours-container');
    const limitedOffersContainer = document.getElementById('limited-offers-container');
    const testimonialsContainer = document.getElementById('testimonials-container');
    const newsContainer = document.getElementById('news-container');
    const faqContainer = document.getElementById('faq-accordion-container');
    const searchInput = document.getElementById('search-input');
    const loadMoreBtn = document.getElementById('load-more-tours');


    // ================== DYNAMIC CONTENT RENDERING ==================

    // Render Popular Destinations
    function renderPopularDestinations() {
        if (!popularDestinationsContainer) return;
        const destinationsData = siteData.popularDestinations || [];
        popularDestinationsContainer.innerHTML = destinationsData.map(dest => `
            <div class="swiper-slide text-center">
                <img src="${dest.img}" alt="${dest.title}" class="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-transparent hover:border-primary-yellow transition">
                <h3 class="font-semibold">${dest.title}</h3>
                <p class="text-sm text-gray-500">${dest.tours} Tours</p>
            </div>
        `).join('');
    }
    
    // Render Featured Tours
    function renderTours() {
        if (!toursContainer) return;
        
        const currentTours = allToursData.slice(0, toursToShow);

        toursContainer.innerHTML = currentTours.map(tour => {
            const randomReviews = Math.floor(Math.random() * (1000 - 200 + 1)) + 200;

            return `
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden group">
                <div class="relative">
                    <img src="${tour.img}" alt="${tour.title}" class="w-full h-64 object-cover">
                    <div class="absolute top-4 left-4 ${tour.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full">${tour.badge}</div>
                    <div class="absolute top-4 right-4 bg-white p-2 rounded-full cursor-pointer opacity-80 hover:opacity-100">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.664l1.318-1.346a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" /></svg>
                    </div>
                    <div class="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm p-2 rounded-lg flex items-center space-x-1">
                        <svg class="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        <span class="text-sm font-semibold">${tour.rating}</span>
                        <span class="text-sm text-gray-500">(${randomReviews} reviews)</span>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-2">${tour.title}</h3>
                    <div class="flex items-center text-sm text-gray-500 space-x-4 mb-4">
                        <div class="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            ${tour.duration}
                        </div>
                        <div class="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            ${tour.groupSize}
                        </div>
                    </div>
                    <div class="flex justify-between items-center pt-4 border-t">
                        <p class="text-xl font-bold text-gray-800">$${tour.price.toFixed(2)} <span class="text-sm font-normal text-gray-500">/ person</span></p>
                        <button class="bg-white border border-gray-300 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition">Book Now</button>
                    </div>
                </div>
            </div>
            `
        }).join('');

        if (toursToShow >= allToursData.length) {
            loadMoreBtn.style.display = 'none';
        }
    }
    
    // Render Limited Offers
    function renderLimitedOffers() {
        if (!limitedOffersContainer) return;
        const offersData = siteData.limitedOffersData || [];
        limitedOffersContainer.innerHTML = offersData.map(offer => `
             <div class="relative rounded-2xl overflow-hidden text-white p-8 bg-cover bg-center h-56 flex flex-col justify-between" style="background-image: url('${offer.img}')">
                <div class="absolute inset-0 bg-black bg-opacity-30"></div>
                <div class="relative z-10">
                    <p class="text-sm font-semibold">${offer.subtitle}</p>
                    <h3 class="text-2xl font-bold mt-1">${offer.title}</h3>
                </div>
                <a href="#" class="relative z-10 font-semibold flex items-center group">
                    View More <span class="ml-2 transition-transform group-hover:translate-x-1">&rarr;</span>
                </a>
             </div>
        `).join('');
    }

    // Render Testimonials
    function renderTestimonials() {
        if (!testimonialsContainer) return;
        const testimonialsData = siteData.testimonialsData || [];
        testimonialsContainer.innerHTML = testimonialsData.map(testimonial => `
            <div class="swiper-slide">
                <div class="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                    <h4 class="font-bold text-lg mb-4 text-gray-800">${testimonial.title}</h4>
                    <p class="text-gray-600 text-sm mb-6 leading-relaxed">${testimonial.text}</p>
                    <div class="flex items-end justify-between pt-4 border-t border-gray-100">
                        <div class="flex items-center">
                            <img src="${testimonial.userAvatar}" alt="${testimonial.userName}" class="w-14 h-14 rounded-full object-cover mr-4 border-2 border-primary-yellow">
                            <div>
                                <p class="font-semibold text-gray-800">${testimonial.userName}</p>
                                <p class="text-xs text-gray-500">${testimonial.userLocation}</p>
                            </div>
                        </div>
                        <div class="flex text-primary-yellow gap-1">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render Popular Spots
    function renderPopularSpots() {
        const spotsContainer = document.getElementById('popular-spots-container');
        if (!spotsContainer) return;
        const spotsData = siteData.popularSpots || [];
        spotsContainer.innerHTML = spotsData.map(spot => `
            <div class="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group cursor-pointer h-56">
                <img src="${spot.img}" alt="${spot.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition duration-300"></div>
                
                <!-- Bottom Label -->
                <div class="absolute bottom-0 left-0 right-0 bg-white p-4 rounded-t-2xl">
                    <h3 class="text-lg font-bold text-gray-800 mb-2">${spot.title}</h3>
                    <div class="flex items-center justify-between text-xs text-gray-600">
                        <div class="flex items-center space-x-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            <span>${spot.tours} Tours</span>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-700 group-hover:translate-x-1 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render News & Guides (can be filtered)
    function renderNews(filteredData) {
        if (!newsContainer) return;
        if (filteredData.length === 0) {
            newsContainer.innerHTML = `<p class="text-center col-span-full text-gray-500">No articles found. Try a different search term.</p>`;
            return;
        }

        newsContainer.innerHTML = filteredData.map(post => `
             <div class="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition group cursor-pointer">
                <div class="relative h-64 overflow-hidden bg-gradient-to-b from-blue-400 to-blue-600">
                    <img src="${post.img}" alt="${post.title}" class="w-full h-full object-cover group-hover:scale-110 transition duration-300">
                    
                    <!-- Category Badge -->
                    <div class="absolute top-4 left-4 bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-full">
                        ${post.category}
                    </div>
                    
                    <!-- Heart Icon -->
                    <button class="absolute top-4 right-4 bg-white p-2 rounded-full hover:bg-gray-100 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                    </button>
                </div>
                
                <div class="p-6">
                    <!-- Title -->
                    <h3 class="text-lg font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-primary-yellow transition">${post.title}</h3>
                    
                    <!-- Meta Info -->
                    <div class="flex items-center text-xs text-gray-500 space-x-4 mb-4 pb-4 border-b border-gray-200">
                        <div class="flex items-center space-x-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            <span>${post.date}</span>
                        </div>
                        <div class="flex items-center space-x-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>6 mins</span>
                        </div>
                        <div class="flex items-center space-x-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20c-1.12 0-2-1.343-2-3s.88-3 2-3 2 1.343 2 3-.88 3-2 3zm0 0c1.12 0 2-1.343 2-3s-.88-3-2-3-2 1.343-2 3 .88 3 2 3zm14 0c-1.12 0-2-1.343-2-3s.88-3 2-3 2 1.343 2 3-.88 3-2 3zm0 0c1.12 0 2-1.343 2-3s-.88-3-2-3-2 1.343-2 3 .88 3 2 3zM7 10h10M3 4h18v2H3V4z" /></svg>
                            <span>38 comments</span>
                        </div>
                    </div>
                    
                    <!-- Author and Button -->
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-2">
                            <img src="https://i.pravatar.cc/150?img=1" alt="${post.author}" class="w-8 h-8 rounded-full object-cover">
                            <span class="text-sm font-medium text-gray-700">${post.author}</span>
                        </div>
                        <button class="text-sm font-semibold text-gray-700 hover:text-primary-yellow transition">
                            Keep Reading
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render FAQ Accordion
    function renderFaq() {
        if (!faqContainer) return;
        const faqData = siteData.faqData || [];
        faqContainer.innerHTML = faqData.map((item, index) => `
            <div class="faq-item">
                <button type="button" class="faq-toggle" aria-expanded="${index === 0 ? 'true' : 'false'}">
                    <span>${item.question}</span>
                    <svg class="faq-icon w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <div class="faq-content ${index === 0 ? 'active' : ''}" style="${index === 0 ? 'max-height: 500px; padding: 0 1.5rem 1.5rem 1.5rem; opacity: 1;' : ''}">
                    <p>${item.answer}</p>
                </div>
            </div>
        `).join('');
    }

    // Initial render
    renderPopularDestinations();
    renderTours();
    renderLimitedOffers();
    renderTestimonials();
    renderPopularSpots();
    renderNews(allNewsData);
    renderFaq();
    
    // ================== EVENT HANDLERS & INTERACTIVITY ==================

    // Load More Tours Button
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            toursToShow += 3; // Increase the number of tours to show
            renderTours();
        });
    }

    // Header Dropdown Logic
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        toggle.addEventListener('click', () => {
            // Close other open dropdowns
            dropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.querySelector('.dropdown-menu').classList.add('hidden');
                }
            });
            menu.classList.toggle('hidden');
        });
    });

    // Close dropdowns when clicking outside
    window.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.querySelector('.dropdown-menu').classList.add('hidden');
            });
        }
    });
    
    // Booking Tabs in Hero Section
    const bookingTabsContainer = document.getElementById('booking-tabs');
    if (bookingTabsContainer) {
        const tabs = bookingTabsContainer.querySelectorAll('.booking-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active-tab', 'text-gray-800', 'border-primary-yellow'));
                tabs.forEach(t => t.classList.add('text-gray-500', 'border-transparent'));
                tab.classList.remove('text-gray-500', 'border-transparent');
                tab.classList.add('active-tab', 'text-gray-800', 'border-primary-yellow');
            });
        });
    }

    // ================== FAQ ACCORDION EVENT HANDLERS ==================
    
    // Setup FAQ Accordion Click Handlers
    function setupFaqAccordion() {
        const faqToggles = document.querySelectorAll('.faq-toggle');
        
        faqToggles.forEach((toggle, index) => {
            toggle.addEventListener('click', () => {
                const faqContent = toggle.nextElementSibling;
                const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
                
                // Close all other accordion items
                faqToggles.forEach((otherToggle, otherIndex) => {
                    if (otherIndex !== index) {
                        const otherContent = otherToggle.nextElementSibling;
                        otherToggle.setAttribute('aria-expanded', 'false');
                        otherContent.classList.remove('active');
                    }
                });
                
                // Toggle current item
                toggle.setAttribute('aria-expanded', !isExpanded);
                faqContent.classList.toggle('active');
            });
        });
    }
    
    // Initialize FAQ accordion after rendering
    setupFaqAccordion();

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Sliders (SwiperJS) Initialization
    try {
        // Hero Image Slider
        const heroSlider = new Swiper('.heroSlider', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.hero-pagination',
                clickable: true,
                dynamicBullets: false,
            },
            navigation: {
                nextEl: '.hero-next',
                prevEl: '.hero-prev',
            },
            effect: 'fade',
            speed: 1000,
        });

        const popularDestinationsSlider = new Swiper('.popular-destinations-slider', {
            slidesPerView: 2,
            spaceBetween: 20,
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next-dest',
                prevEl: '.swiper-button-prev-dest',
            },
            breakpoints: {
                640: { slidesPerView: 3 },
                768: { slidesPerView: 4 },
                1024: { slidesPerView: 6 },
                1280: { slidesPerView: 7 },
            }
        });

        const testimonialsSlider = new Swiper('.testimonials-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next-testimonial',
                prevEl: '.swiper-button-prev-testimonial',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            }
        });
    } catch (e) {
        console.warn("Swiper components not found. Skipping slider initialization.");
    }
    
    // ================== FORM VALIDATION ==================
    
    // Email validation regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Function to validate email
    function validateEmail(email) {
        return emailRegex.test(email);
    }
    
    // Function to show form error
    function showFormError(input, message) {
        input.classList.add('border-red-500', 'ring-red-500');
        input.classList.remove('border-green-500', 'ring-green-500');
        
        let errorEl = input.nextElementSibling;
        if (!errorEl || !errorEl.classList.contains('error-message')) {
            errorEl = document.createElement('p');
            errorEl.className = 'error-message text-red-500 text-sm mt-1';
            input.parentElement.appendChild(errorEl);
        }
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }
    
    // Function to show form success
    function showFormSuccess(input, message) {
        input.classList.remove('border-red-500', 'ring-red-500');
        input.classList.add('border-green-500', 'ring-green-500');
        
        let errorEl = input.nextElementSibling;
        if (errorEl && errorEl.classList.contains('error-message')) {
            errorEl.style.display = 'none';
        }
    }
    
    // Function to clear form
    function clearFormErrors(form) {
        form.querySelectorAll('input, textarea').forEach(input => {
            input.classList.remove('border-red-500', 'ring-red-500', 'border-green-500', 'ring-green-500');
        });
        form.querySelectorAll('.error-message').forEach(el => {
            el.style.display = 'none';
        });
    }
    
    // Newsletter Form Validation
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        const newsletterEmail = document.getElementById('newsletter-email');
        const newsletterMessage = document.getElementById('newsletter-message');
        
        // Real-time validation on input
        newsletterEmail.addEventListener('blur', (e) => {
            const email = e.target.value.trim();
            if (email === '') {
                showFormError(e.target, 'Email is required');
            } else if (!validateEmail(email)) {
                showFormError(e.target, 'Please enter a valid email address');
            } else {
                showFormSuccess(e.target, '');
            }
        });
        
        // Submit handler
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = newsletterEmail.value.trim();
            
            // Validation
            if (!email) {
                showFormError(newsletterEmail, 'Email is required');
                return;
            }
            
            if (!validateEmail(email)) {
                showFormError(newsletterEmail, 'Please enter a valid email address');
                return;
            }
            
            // Success
            showFormSuccess(newsletterEmail, '');
            newsletterMessage.innerHTML = '<span class="text-green-500">✅ Success! Thank you for subscribing.</span>';
            newsletterMessage.style.display = 'block';
            newsletterForm.reset();
            
            setTimeout(() => {
                newsletterMessage.style.display = 'none';
            }, 4000);
        });
    }
    
    // Booking Form Validation
    const bookingForm = document.querySelector('.heroSlider ~ .absolute form') || document.querySelector('form[id*="booking"]');
    if (bookingForm) {
        const locationInput = document.getElementById('location');
        const checkInInput = document.getElementById('check-in');
        
        // Real-time validation
        if (locationInput) {
            locationInput.addEventListener('blur', (e) => {
                if (e.target.value.trim() === '') {
                    showFormError(e.target, 'Location is required');
                } else {
                    showFormSuccess(e.target, '');
                }
            });
        }
        
        if (checkInInput) {
            checkInInput.addEventListener('blur', (e) => {
                if (e.target.value.trim() === '') {
                    showFormError(e.target, 'Check-in date is required');
                } else {
                    showFormSuccess(e.target, '');
                }
            });
        }
        
        // Submit handler
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const location = locationInput?.value.trim();
            const checkIn = checkInInput?.value.trim();
            
            // Clear previous errors
            clearFormErrors(bookingForm);
            
            // Validate fields
            if (!location) {
                showFormError(locationInput, 'Location is required');
                isValid = false;
            }
            
            if (!checkIn) {
                showFormError(checkInInput, 'Check-in date is required');
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'bg-green-100 text-green-700 p-3 rounded mb-4 flex items-center';
                successMsg.innerHTML = '<span style="margin-right: 8px;">✅</span> Booking search initiated!';
                bookingForm.prepend(successMsg);
                
                setTimeout(() => {
                    successMsg.remove();
                }, 3000);
            }
        });
    }

    // FAQ Accordion Logic
    if (faqContainer) {
        faqContainer.addEventListener('click', (e) => {
            const toggleButton = e.target.closest('.faq-toggle');
            if (!toggleButton) return;

            const content = toggleButton.parentElement.nextElementSibling;
            const icon = toggleButton.querySelector('.faq-icon');
            const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';

            toggleButton.setAttribute('aria-expanded', !isExpanded);
            content.classList.toggle('hidden');
            icon.classList.toggle('rotate-180');
        });
    }

    // ================== SEARCH FUNCTIONALITY ==================
    
    // Global search function that filters multiple data sources
    function performGlobalSearch(query) {
        if (!query || query.trim() === '') {
            // Reset to show all content
            renderTours();
            renderNews(allNewsData);
            renderPopularDestinations();
            renderPopularSpots();
            return;
        }
        
        const lowerQuery = query.toLowerCase();
        
        // Filter tours
        const filteredTours = allToursData.filter(tour => 
            tour.title.toLowerCase().includes(lowerQuery) ||
            tour.badge.toLowerCase().includes(lowerQuery)
        );
        
        // Filter news
        const filteredNews = allNewsData.filter(news => 
            news.title.toLowerCase().includes(lowerQuery) ||
            news.content.toLowerCase().includes(lowerQuery) ||
            news.author.toLowerCase().includes(lowerQuery) ||
            news.category.toLowerCase().includes(lowerQuery)
        );
        
        // Filter destinations
        const filteredDestinations = siteData.popularDestinations.filter(dest =>
            dest.title.toLowerCase().includes(lowerQuery)
        );
        
        // Filter spots
        const filteredSpots = siteData.popularSpots.filter(spot =>
            spot.title.toLowerCase().includes(lowerQuery)
        );
        
        // Render filtered results
        if (filteredTours.length > 0) {
            renderFilteredTours(filteredTours);
        } else {
            const toursContainer = document.getElementById('featured-tours-container');
            if (toursContainer) {
                toursContainer.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8">No tours found matching "' + query + '"</p>';
            }
        }
        
        if (filteredNews.length > 0) {
            renderNews(filteredNews);
        } else {
            const newsContainer = document.getElementById('news-container');
            if (newsContainer) {
                newsContainer.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8">No articles found matching "' + query + '"</p>';
            }
        }
    }
    
    // Function to render filtered tours
    function renderFilteredTours(tours) {
        const toursContainer = document.getElementById('featured-tours-container');
        if (!toursContainer) return;
        
        toursContainer.innerHTML = tours.map(tour => {
            const randomReviews = Math.floor(Math.random() * (1000 - 200 + 1)) + 200;
            
            return `
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden group">
                <div class="relative">
                    <img src="${tour.img}" alt="${tour.title}" class="w-full h-64 object-cover group-hover:scale-105 transition duration-300">
                    <div class="absolute top-4 left-4 ${tour.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full">${tour.badge}</div>
                </div>
                <div class="p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary-yellow transition">${tour.title}</h3>
                    <div class="flex items-center justify-between mb-4 text-sm text-gray-500">
                        <div class="flex items-center space-x-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>${tour.duration}</span>
                        </div>
                        <div class="flex items-center space-x-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-2a6 6 0 0112 0v2zm0 0h6v-2a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            <span>${tour.groupSize}</span>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div>
                            <div class="flex items-center text-yellow-400 mb-1">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                <span class="ml-1 text-sm font-semibold text-gray-700">${tour.rating}</span>
                            </div>
                            <p class="text-xs text-gray-500">(${randomReviews} reviews)</p>
                        </div>
                        <p class="text-lg font-bold text-primary-yellow">$${tour.price.toFixed(2)}</p>
                    </div>
                </div>
            </div>
            `;
        }).join('');
    }
    
    // Search input handler
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            performGlobalSearch(e.target.value);
        });
    }
});

