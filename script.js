
// DESTINATION DATA
const destinations = [
    {
        name: "Manali",
        category: "mountain",
        location: "Himachal Pradesh, India",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
        description: "Snow-covered mountains, scenic valleys and cosy cafés.",
        duration: "4-5 Days",
        tag: "Mountain Escape",
        trip: "manali"
    },
    {
        name: "Goa",
        category: "beach",
        location: "Western India",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
        description: "Golden beaches, sunsets, seafood and vibrant nightlife.",
        duration: "3-5 Days",
        tag: "Beach Paradise",
        trip: "goa"
    },
    {
        name: "Jaipur",
        category: "culture",
        location: "Rajasthan, India",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
        description: "Royal palaces, colourful markets and rich traditions.",
        duration: "2-3 Days",
        tag: "Royal Heritage",
        trip: "jaipur"
    },
    {
        name: "Rishikesh",
        category: "mountain",
        location: "Uttarakhand, India",
        image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=900",
        description: "River adventures, mountain views and peaceful escapes.",
        duration: "2-3 Days",
        tag: "Adventure",
        trip: "rishikesh"
    },
    {
        name: "Kerala",
        category: "nature",
        location: "Southern India",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
        description: "Lush backwaters, tea gardens and tropical beauty.",
        duration: "5-6 Days",
        tag: "Nature Escape",
        trip: "kerala"
    },
    {
        name: "Udaipur",
        category: "culture",
        location: "Rajasthan, India",
        image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=900",
        description: "Romantic lakes, heritage hotels and beautiful architecture.",
        duration: "2-3 Days",
        tag: "Lake City",
        trip: "jaipur"
    }
];

// ITINERARY DATA
const itineraries = {
    manali: {
        title: "Manali Mountain Escape",
        subtitle: "A refreshing Himalayan journey full of snow, nature and adventure.",
        duration: "4 Days / 3 Nights",
        days: [
            {
                day: "DAY 01",
                title: "Arrival & Old Manali",
                description: "Arrive in Manali, explore Mall Road, visit Hadimba Temple and relax at the charming Old Manali cafés.",
                tags: ["Hadimba Temple", "Old Manali", "Café Hopping"]
            },
            {
                day: "DAY 02",
                title: "Solang Valley Adventure",
                description: "Spend the day enjoying mountain scenery and seasonal adventure activities. Try paragliding or skiing when conditions permit.",
                tags: ["Solang Valley", "Paragliding", "Snow Activities"]
            },
            {
                day: "DAY 03",
                title: "Naggar & Local Food",
                description: "Explore Naggar Castle, enjoy mountain views and discover local Himachali cuisine.",
                tags: ["Naggar Castle", "Himachali Dham", "Local Cafés"]
            },
            {
                day: "DAY 04",
                title: "Nature & Departure",
                description: "Enjoy a relaxed morning, shop for souvenirs and depart with beautiful memories.",
                tags: ["Nature Walk", "Shopping", "Departure"]
            }
        ]
    },

    goa: {
        title: "Goa Coastal Getaway",
        subtitle: "Beach sunsets, water sports and unforgettable coastal flavours.",
        duration: "4 Days / 3 Nights",
        days: [
            {
                day: "DAY 01",
                title: "Welcome to Goa",
                description: "Explore Baga and Calangute beaches, enjoy sunset views and discover Goan seafood.",
                tags: ["Baga Beach", "Calangute", "Seafood"]
            },
            {
                day: "DAY 02",
                title: "Water Sports & Beaches",
                description: "Try water sports with licensed operators and relax at beautiful coastal spots.",
                tags: ["Parasailing", "Dolphin Tours", "Beach Cafés"]
            },
            {
                day: "DAY 03",
                title: "South Goa Exploration",
                description: "Discover Palolem Beach, Cabo de Rama Fort and scenic coastal villages.",
                tags: ["Palolem", "Cabo de Rama", "Goan Curry"]
            },
            {
                day: "DAY 04",
                title: "Markets & Departure",
                description: "Explore local markets, enjoy breakfast and head back home.",
                tags: ["Local Markets", "Breakfast", "Departure"]
            }
        ]
    },

    jaipur: {
        title: "Jaipur Royal Heritage",
        subtitle: "Discover royal architecture, colourful streets and traditional Rajasthani food.",
        duration: "3 Days / 2 Nights",
        days: [
            {
                day: "DAY 01",
                title: "The Pink City",
                description: "Visit Hawa Mahal, City Palace and Jantar Mantar. End your day with traditional Rajasthani food.",
                tags: ["Hawa Mahal", "City Palace", "Dal Baati Churma"]
            },
            {
                day: "DAY 02",
                title: "Forts & Royal Views",
                description: "Explore Amber Fort, Jaigarh Fort and the scenic Panna Meena ka Kund.",
                tags: ["Amber Fort", "Jaigarh", "Photography"]
            },
            {
                day: "DAY 03",
                title: "Shopping & Street Food",
                description: "Explore Johari Bazaar and Bapu Bazaar. Try kachori, lassi and local sweets.",
                tags: ["Johari Bazaar", "Pyaaz Kachori", "Lassi"]
            }
        ]
    },

    rishikesh: {
        title: "Rishikesh Adventure Trail",
        subtitle: "River rafting, mountain trails, yoga and unforgettable Ganga views.",
        duration: "3 Days / 2 Nights",
        days: [
            {
                day: "DAY 01",
                title: "Explore the Riverside",
                description: "Visit Ram Jhula, Laxman Jhula area and enjoy the evening Ganga Aarti at Triveni Ghat.",
                tags: ["Ram Jhula", "Ganga Aarti", "Cafés"]
            },
            {
                day: "DAY 02",
                title: "Adventure Day",
                description: "Enjoy river rafting with an authorized operator, explore nature trails and experience the outdoors.",
                tags: ["River Rafting", "Nature Trails", "Camping"]
            },
            {
                day: "DAY 03",
                title: "Peace & Local Food",
                description: "Enjoy a yoga session, visit Neer Garh Waterfall and discover local vegetarian food.",
                tags: ["Yoga", "Waterfall", "Local Food"]
            }
        ]
    },

    kerala: {
        title: "Kerala Tropical Journey",
        subtitle: "Backwaters, tea plantations, tropical landscapes and South Indian cuisine.",
        duration: "5 Days / 4 Nights",
        days: [
            {
                day: "DAY 01",
                title: "Kochi Discoveries",
                description: "Explore Fort Kochi, Chinese fishing nets and charming streets filled with cafés.",
                tags: ["Fort Kochi", "Chinese Nets", "Seafood"]
            },
            {
                day: "DAY 02",
                title: "Munnar Hills",
                description: "Travel to Munnar and explore its beautiful tea plantations and viewpoints.",
                tags: ["Tea Gardens", "Mountain Views", "Tea Museum"]
            },
            {
                day: "DAY 03",
                title: "Nature & Wildlife",
                description: "Explore Eravikulam National Park subject to seasonal access and enjoy the natural beauty of Munnar.",
                tags: ["National Park", "Nature Walk", "Local Cuisine"]
            },
            {
                day: "DAY 04",
                title: "Alleppey Backwaters",
                description: "Experience the famous Kerala backwaters and enjoy a traditional houseboat experience.",
                tags: ["Houseboat", "Backwaters", "Kerala Sadya"]
            },
            {
                day: "DAY 05",
                title: "Departure",
                description: "Enjoy a traditional breakfast and depart after your tropical escape.",
                tags: ["Breakfast", "Shopping", "Departure"]
            }
        ]
    }
};


// RENDER DESTINATIONS
const destinationGrid = document.getElementById("destinationGrid");

function renderDestinations(filter = "all") {
    const filtered = destinations.filter(item =>
        filter === "all" || item.category === filter
    );

    destinationGrid.innerHTML = filtered.map(item => `
        <article class="destination-card">
            <div class="destination-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="destination-tag">${item.tag}</span>
            </div>

            <div class="destination-details">
                <h3>${item.name}</h3>
                <p>${item.location} · ${item.description}</p>

                <div class="destination-meta">
                    <span>◷ ${item.duration}</span>
                    <a href="#itineraries"
                       class="details-link"
                       data-trip="${item.trip}">
                       Explore trip ↗
                    </a>
                </div>
            </div>
        </article>
    `).join("");
}


// FILTER BUTTONS
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        renderDestinations(button.dataset.filter);
    });
});


// RENDER ITINERARIES
const itineraryContent = document.getElementById("itineraryContent");

function renderItinerary(trip) {
    const data = itineraries[trip];

    if (!data) return;

    itineraryContent.innerHTML = `
        <div class="trip-header">
            <div>
                <h3>${data.title}</h3>
                <p>${data.subtitle}</p>
            </div>

            <span class="trip-duration">${data.duration}</span>
        </div>

        <div class="day-list">
            ${data.days.map(day => `
                <article class="day-item">
                    <div class="day-number">${day.day}</div>

                    <div>
                        <h4>${day.title}</h4>
                        <p>${day.description}</p>

                        <div class="trip-tags">
                            ${day.tags.map(tag => `<span>${tag}</span>`).join("")}
                        </div>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}


// ITINERARY TABS
document.querySelectorAll(".itinerary-tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".itinerary-tab.active")
            ?.classList.remove("active");

        button.classList.add("active");

        renderItinerary(button.dataset.trip);
    });
});


// DESTINATION TO ITINERARY NAVIGATION
destinationGrid.addEventListener("click", event => {
    const link = event.target.closest("[data-trip]");

    if (!link) return;

    const trip = link.dataset.trip;

    const tab = document.querySelector(
        `.itinerary-tab[data-trip="${trip}"]`
    );

    if (tab) {
        document.querySelector(".itinerary-tab.active")
            ?.classList.remove("active");

        tab.classList.add("active");
        renderItinerary(trip);
    }
});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// INITIALIZE WEBSITE
renderDestinations();
renderItinerary("manali");
