document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Fade-in sections on scroll
    const fadeInSections = document.querySelectorAll('.fade-in-section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeInSections.forEach(section => {
        observer.observe(section);
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Simple CTA button handler
    const bookingBtn = document.querySelector('.booking-btn');
    if (bookingBtn) {
        bookingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Vehicle data
    const vehicles = {
        'luxury-coach': {
            name: 'Luxury Coach',
            icon: 'fas fa-bus',
            model: 'Volvo B9R',
            capacity: 40,
            cost: '$500',
            features: 'Reclining seats, Wi-Fi, AC, onboard restroom',
            image: 'https://source.unsplash.com/random/600x400/?bus',
            specs: {
                engine: 'Volvo D9B, 9.3L, 380 HP',
                fuelEfficiency: '6-8 km/L',
                specialFeatures: 'Advanced climate control, ergonomic seating, onboard entertainment system'
            }
        },
        'mini-bus': {
            name: 'Mini Bus',
            icon: 'fas fa-bus-alt',
            model: 'Mercedes Sprinter',
            capacity: 20,
            cost: '$300',
            features: 'Compact design, AC, comfortable seating',
            image: 'https://source.unsplash.com/random/600x400/?minibus',
            specs: {
                engine: 'Mercedes OM651, 2.2L, 163 HP',
                fuelEfficiency: '10-12 km/L',
                specialFeatures: 'High maneuverability, ideal for small groups, USB charging ports'
            }
        },
        'double-decker': {
            name: 'Double Decker',
            icon: 'fas fa-bus',
            model: 'Neoplan Skyliner',
            capacity: 70,
            cost: '$800',
            features: 'Panoramic views, spacious seating, entertainment system',
            image: 'https://source.unsplash.com/random/600x400/?doubledecker',
            specs: {
                engine: 'MAN D2676, 12.4L, 480 HP',
                fuelEfficiency: '5-7 km/L',
                specialFeatures: 'Upper deck lounge, premium audio-visual system, large luggage capacity'
            }
        },
        'executive-coach': {
            name: 'Executive Coach',
            icon: 'fas fa-bus',
            model: 'Setra S 517 HD',
            capacity: 50,
            cost: '$600',
            features: 'Leather seats, Wi-Fi, power outlets, premium sound system',
            image: 'https://source.unsplash.com/random/600x400/?executivebus',
            specs: {
                engine: 'Mercedes OM471, 12.8L, 422 HP',
                fuelEfficiency: '6-8 km/L',
                specialFeatures: 'Luxury interior, individual reading lights, spacious legroom'
            }
        },
        'sleeper-bus': {
            name: 'Sleeper Bus',
            icon: 'fas fa-bed',
            model: 'Prevost H3-45',
            capacity: 30,
            cost: '$700',
            features: 'Bunk beds, privacy curtains, onboard kitchenette, restroom',
            image: 'https://source.unsplash.com/random/600x400/?sleeperbus',
            specs: {
                engine: 'Volvo D13, 12.8L, 405 HP',
                fuelEfficiency: '5-7 km/L',
                specialFeatures: 'Comfortable bunk beds, individual climate control, onboard shower'
            }
        },
        'accessible-minibus': {
            name: 'Accessible Minibus',
            icon: 'fas fa-wheelchair',
            model: 'Ford Transit',
            capacity: 15,
            cost: '$350',
            features: 'Wheelchair lift, spacious interior, AC, safety harnesses',
            image: 'https://source.unsplash.com/random/600x400/?minibus',
            specs: {
                engine: 'Ford EcoBoost, 3.5L, 275 HP',
                fuelEfficiency: '8-10 km/L',
                specialFeatures: 'Hydraulic wheelchair lift, accessible seating, reinforced safety features'
            }
        },
        'party-bus': {
            name: 'Party Bus',
            icon: 'fas fa-music',
            model: 'Freightliner M2',
            capacity: 25,
            cost: '$450',
            features: 'LED lighting, premium audio, dance floor, beverage bar',
            image: 'https://source.unsplash.com/random/600x400/?partybus',
            specs: {
                engine: 'Cummins ISB, 6.7L, 300 HP',
                fuelEfficiency: '7-9 km/L',
                specialFeatures: 'Mood lighting, surround sound system, built-in bar'
            }
        },
        'luxury-van': {
            name: 'Luxury Van',
            icon: 'fas fa-car',
            model: 'Mercedes-Benz Metris',
            capacity: 8,
            cost: '$200',
            features: 'Plush seating, climate control, tinted windows, USB charging',
            image: 'https://source.unsplash.com/random/600x400/?luxuryvan',
            specs: {
                engine: 'Mercedes M274, 2.0L, 208 HP',
                fuelEfficiency: '12-14 km/L',
                specialFeatures: 'Premium leather interior, advanced climate control, compact luxury'
            }
        },
        'tour-coach': {
            name: 'Tour Coach',
            icon: 'fas fa-bus',
            model: 'Van Hool TX',
            capacity: 56,
            cost: '$650',
            features: 'Panoramic windows, reclining seats, Wi-Fi, onboard entertainment',
            image: 'https://source.unsplash.com/random/600x400/?tourbus',
            specs: {
                engine: 'DAF MX-11, 10.8L, 435 HP',
                fuelEfficiency: '6-8 km/L',
                specialFeatures: 'Wide panoramic windows, high-capacity luggage, onboard restroom'
            }
        }
    };

    // Tour data
    const tours = {
        'araku-vizag': {
            name: 'Araku and Vizag',
            icon: 'fas fa-map-marker-alt',
            duration: '3 Days / 2 Nights',
            price: '5000 per person',
            description: 'Explore scenic coastal towns with our Luxury Coach.',
            image: 'https://source.unsplash.com/random/600x400/?araku',
            vehicle: 'Luxury Coach',
            itinerary: [
                'Day 1: Arrival and initial tour.',
                'Day 2: Main exploration.',
                'Day 3: Departure.'
            ],
            inclusions: [
                'Accommodation.',
                'Meals.',
                'Guided tours.'
            ]
        },
        'maredumelli': {
            name: 'Maredumelli',
            icon: 'fas fa-mountain',
            duration: '5 Days / 4 Nights',
            price: '4000 per person',
            description: 'Journey through breathtaking mountains with our Double Decker bus.',
            image: 'https://source.unsplash.com/random/600x400/?forest',
            vehicle: 'Double Decker',
            itinerary: [
                'Day 1: Arrival and initial tour.',
                'Day 2: Main exploration.',
                'Day 3: Departure.'
            ],
            inclusions: [
                'Accommodation.',
                'Meals.',
                'Guided tours.'
            ]
        },
        'goa-beach': {
            name: 'Goa Beach Getaway',
            icon: 'fas fa-umbrella-beach',
            duration: '4 Days / 3 Nights',
            price: '6000 per person',
            description: 'Relax on the sunny beaches of Goa with our Mini Bus.',
            image: 'https://source.unsplash.com/random/600x400/?beach',
            vehicle: 'Mini Bus',
            itinerary: [
                'Day 1: Arrival and initial tour.',
                'Day 2: Main exploration.',
                'Day 3: Departure.'
            ],
            inclusions: [
                'Accommodation.',
                'Meals.',
                'Guided tours.'
            ]
        },
        'hampi-heritage': {
            name: 'Hampi Heritage Tour',
            icon: 'fas fa-monument',
            duration: '3 Days / 2 Nights',
            price: '4500 per person',
            description: 'Discover the ancient ruins of Hampi with our Luxury Coach.',
            image: 'https://source.unsplash.com/random/600x400/?ruins',
            vehicle: 'Luxury Coach',
            itinerary: [
                'Day 1: Arrival and initial tour.',
                'Day 2: Main exploration.',
                'Day 3: Departure.'
            ],
            inclusions: [
                'Accommodation.',
                'Meals.',
                'Guided tours.'
            ]
        },
        'kerala-backwaters': {
            name: 'Kerala Backwaters',
            icon: 'fas fa-water',
            duration: '6 Days / 5 Nights',
            price: '7000 per person',
            description: 'Cruise through Kerala’s serene backwaters with our Double Decker bus.',
            image: 'https://source.unsplash.com/random/600x400/?backwaters',
            vehicle: 'Double Decker',
            itinerary: [
                'Day 1: Arrival and initial tour.',
                'Day 2: Main exploration.',
                'Day 3: Departure.'
            ],
            inclusions: [
                'Accommodation.',
                'Meals.',
                'Guided tours.'
            ]
        },
        'ooty-hill': {
            name: 'Ooty Hill Retreat',
            icon: 'fas fa-tree',
            duration: '4 Days / 3 Nights',
            price: '5500 per person',
            description: 'Escape to the cool hills of Ooty with our Mini Bus.',
            image: 'https://source.unsplash.com/random/600x400/?hills',
            vehicle: 'Mini Bus',
            itinerary: [
                'Day 1: Arrival and initial tour.',
                'Day 2: Main exploration.',
                'Day 3: Departure.'
            ],
            inclusions: [
                'Accommodation.',
                'Meals.',
                'Guided tours.'
            ]
        }
    };

    // Vehicle Modal handling
    const vehicleModal = document.getElementById('vehicleModal');
    const vehicleModalClose = vehicleModal.querySelector('.modal-close');
    const vehicleDetailsButtons = document.querySelectorAll('.vehicle-details-btn');

    vehicleDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const vehicleId = button.dataset.vehicle;
            const vehicle = vehicles[vehicleId] || vehicles['luxury-coach'];

            document.getElementById('vehicle-title').textContent = `${vehicle.name} Details`;
            document.getElementById('vehicle-name').innerHTML = `<i class="${vehicle.icon} mr-2"></i>${vehicle.name}`;
            document.getElementById('vehicle-image').src = vehicle.image;
            document.getElementById('vehicle-model').textContent = `Model: ${vehicle.model}`;
            document.getElementById('vehicle-capacity').textContent = `Seating Capacity: ${vehicle.capacity}`;
            document.getElementById('vehicle-cost').textContent = `Cost per Day: ${vehicle.cost}`;
            document.getElementById('vehicle-features').textContent = `Features: ${vehicle.features}`;
            document.getElementById('vehicle-specs').innerHTML = `
                <li>Engine: ${vehicle.specs.engine}</li>
                <li>Fuel Efficiency: ${vehicle.specs.fuelEfficiency}</li>
                <li>Special Features: ${vehicle.specs.specialFeatures}</li>
            `;
            document.getElementById('vehicle-whatsapp').href = `https://wa.me/916302078906?text=Hello%20TravelWheels!%20I’m%20interested%20in%20the%20${vehicle.name}`;

            vehicleModal.style.display = 'flex';
        });
    });

    vehicleModalClose.addEventListener('click', () => {
        vehicleModal.style.display = 'none';
    });

    // Tour Modal handling
    const tourModal = document.getElementById('tourModal');
    const tourModalClose = tourModal.querySelector('.modal-close');
    const tourDetailsButtons = document.querySelectorAll('.tour-details-btn');

    tourDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tourId = button.dataset.tour;
            const tour = tours[tourId] || tours['araku-vizag'];

            document.getElementById('tour-title').textContent = tour.name;
            document.getElementById('tour-image').src = tour.image;
            document.getElementById('tour-description').textContent = `Description: ${tour.description}`;
            document.getElementById('tour-duration-summary').textContent = `Duration: ${tour.duration}`;
            document.getElementById('tour-price-summary').textContent = `Price: ${tour.price}`;
            document.getElementById('tour-vehicle').textContent = `Vehicle Type: ${tour.vehicle}`;
            document.getElementById('tour-itinerary').innerHTML = tour.itinerary.map(item => `<li>${item}</li>`).join('');
            document.getElementById('tour-inclusions').innerHTML = tour.inclusions.map(item => `<li>${item}</li>`).join('');
            document.getElementById('tour-whatsapp').href = `https://wa.me/916302078906?text=Hello%20TravelWheels!%20I’m%20interested%20in%20the%20${tour.name}`;

            tourModal.style.display = 'flex';
        });
    });

    tourModalClose.addEventListener('click', () => {
        tourModal.style.display = 'none';
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === vehicleModal) {
            vehicleModal.style.display = 'none';
        }
        if (e.target === tourModal) {
            tourModal.style.display = 'none';
        }
    });

    // Booking form submission handler
    const bookingFormButton = document.querySelector('.booking-form-container button');
    bookingFormButton.addEventListener('click', (e) => {
        e.preventDefault();
        const fullName = document.getElementById('full-name').value;
        const phone = document.getElementById('phone').value;
        const concern = document.getElementById('concern').value;
        const busSelect = document.getElementById('bus-select').value;
        const tourSelect = document.getElementById('tour-select').value;
        const preferredDateTime = document.getElementById('preferred-date-time').value;

        if (fullName && phone && concern && busSelect && tourSelect && preferredDateTime) {
            alert(`Booking submitted!\n\nName: ${fullName}\nPhone: ${phone}\nConcern: ${concern}\nBus: ${busSelect}\nTour: ${tourSelect}\nPreferred Date/Time: ${preferredDateTime}\n\nWe will contact you soon!`);
        } else {
            alert('Please fill out all fields before submitting.');
        }
    });
});