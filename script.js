function addMessage(role, text) {
    const chatWindow = document.getElementById("chatWindow");
    const message = document.createElement("div");
    message.className = `message ${role}`;

    const label = document.createElement("div");
    label.className = "message-label";
    label.textContent = role === "user" ? "You" : "Atlas";

    const body = document.createElement("p");
    body.innerHTML = text;

    message.appendChild(label);
    message.appendChild(body);
    chatWindow.appendChild(message);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendMessage(event) {
    event.preventDefault();
    const input = document.getElementById("chatInput");
    const userText = input.value.trim();

    if (!userText) {
        return;
    }

    addMessage("user", userText);
    input.value = "";

    setTimeout(() => {
        const response = getSampleResponse(userText);
        addMessage("bot", response);
    }, 600);
}

function usePrompt(promptText) {
    document.getElementById("chatInput").value = promptText;
    document.getElementById("chatForm").requestSubmit();
}

function getSampleResponse(text) {
    const lowerText = text.toLowerCase();

    const itineraries = {
        goa: "Day 1:<br>- Baga Beach<br>- Calangute Beach<br>- Sunset at Fort Aguada<br><br>Day 2:<br>- Dudhsagar Falls<br>- Spice Plantation<br>- Local Goan Dinner<br><br>Day 3:<br>- Old Goa Churches<br>- Panjim Market<br>- Evening cruise on the Mandovi River",
        manali: "Day 1:<br>- Visit Hadimba Temple and nearby cedar forest<br>- Walk through Old Manali<br>- Try local apple cider<br><br>Day 2:<br>- Day trip to Solang Valley<br>- Paragliding or scenic gondola ride<br>- Explore snow views<br><br>Day 3:<br>- Stroll Mall Road<br>- Visit Vashisht hot springs<br>- Relax at a cozy café",
        jaipur: "Day 1:<br>- Explore Amber Fort<br>- Visit Jal Mahal<br>- Walk through the old city<br><br>Day 2:<br>- Tour City Palace and Jantar Mantar<br>- See Hawa Mahal<br>- Enjoy a local Rajasthani lunch<br><br>Day 3:<br>- Shop at Johari Bazaar and Bapu Bazaar<br>- Visit Nahargarh Fort for sunset",
        mumbai: "Day 1:<br>- Walk Marine Drive and see the Gateway of India<br>- Visit Colaba Causeway<br>- Catch the sunset at Chowpatty Beach<br><br>Day 2:<br>- Explore Elephanta Caves or local art districts<br>- Visit the Dhobi Ghat and Chhatrapati Shivaji Terminus<br>- Enjoy street food in Bandra<br><br>Day 3:<br>- Relax at Juhu Beach<br>- Visit ISKCON Temple<br>- Shop in local markets",
        kerala: "Day 1:<br>- Arrive in Kochi and visit Fort Kochi<br>- See Chinese fishing nets<br>- Explore art cafés<br><br>Day 2:<br>- Take a houseboat in Alleppey backwaters<br>- Enjoy traditional Kerala meals<br>- Relax on the water<br><br>Day 3:<br>- Visit Munnar tea gardens<br>- See a spice plantation<br>- Watch sunset over the hills",
        udaipur: "Day 1:<br>- Tour City Palace and Lake Pichola<br>- Visit Jag Mandir by boat<br>- Enjoy lakeside dining<br><br>Day 2:<br>- Explore Saheliyon ki Bari<br>- Visit Jagdish Temple<br>- Catch sunset from Monsoon Palace<br><br>Day 3:<br>- Walk through local bazaars<br>- Visit Fateh Sagar Lake<br>- Relax at a heritage hotel",
        shimla: "Day 1:<br>- Walk the Ridge and visit Christ Church<br>- Explore Mall Road<br>- Try local bakery treats<br><br>Day 2:<br>- Visit Kufri for forest views and adventure sports<br>- Walk through pine forests<br>- Enjoy a mountain café<br><br>Day 3:<br>- Explore Jakhu Temple<br>- Visit historic Viceregal Lodge<br>- Relax at a cozy cottage",
        rishikesh: "Day 1:<br>- Visit Laxman Jhula and Ram Jhula<br>- Explore Beatles Ashram<br>- Enjoy a riverside café<br><br>Day 2:<br>- Try rafting on the Ganges<br>- Visit Triveni Ghat for evening aarti<br>- Relax with yoga by the river<br><br>Day 3:<br>- Take a short hike to Neelkanth Mahadev Temple<br>- Explore local markets<br>- Enjoy wellness time in a yoga retreat",
        ooty: "Day 1:<br>- Visit Ooty Lake and take a boat ride<br>- Stroll the Botanical Garden<br>- Try Nilgiri tea<br><br>Day 2:<br>- Ride the Nilgiri Mountain Railway to Coonoor<br>- Visit tea estates and viewpoints<br>- Explore Sim's Park<br><br>Day 3:<br>- Visit Doddabetta Peak<br>- Enjoy a flower show or tea tasting<br>- Relax in the hill station atmosphere",
        andaman: "Day 1:<br>- Relax at Radhanagar Beach on Havelock Island<br>- Swim in clear water<br>- Enjoy a beach picnic<br><br>Day 2:<br>- Snorkel at Elephant Beach or Neil Island<br>- Discover coral reefs<br>- Try fresh seafood<br><br>Day 3:<br>- Visit Cellular Jail in Port Blair<br>- Explore local markets<br>- Watch the light and sound show"
    };

    const supportedCities = Object.keys(itineraries);
    const city = supportedCities.find(cityName => lowerText.includes(cityName));

    if (city && (lowerText.includes("plan") || lowerText.includes("itinerary") || lowerText.includes("trip"))) {
        return `Here is a 3-day itinerary for ${city.charAt(0).toUpperCase() + city.slice(1)}:<br>${itineraries[city]}`;
    }

    if (lowerText.includes("manali") && lowerText.includes("20,000")) {
        return "A budget-friendly Manali trip can include:<br>• Day 1: Walk around Old Manali and visit the Hadimba Temple.<br>• Day 2: Take a day trip to Solang Valley and enjoy scenic views.<br>• Day 3: Explore Mall Road, try local food, and relax with a cup of chai.";
    }

    if (lowerText.includes("jaipur")) {
        return "Top Jaipur places to visit:<br>• Amber Fort and Jal Mahal.<br>• City Palace, Hawa Mahal, and Jantar Mantar.<br>• Local markets like Johari Bazaar and Bapu Bazaar for shopping.";
    }

    if (lowerText.includes("budget")) {
        return "A smart tip for budget travel is to book trains or buses early, choose simple guesthouses, and eat at local cafes. Ask me for a city and I will give more detail!";
    }

    return "That sounds like a great travel idea! I can help you plan flights, places to visit, daily activities, and budget-friendly tips. Try asking about a destination or a budget-aware itinerary.";
}

function generatePlan(event) {
    if (event) {
        event.preventDefault();
    }

    const destination = document.getElementById("destinationInput").value.trim();
    const people = Number(document.getElementById("peopleInput").value) || 1;
    const budget = Number(document.getElementById("budgetInput").value) || 0;
    const days = Number(document.getElementById("daysInput").value) || 1;

    if (!destination) {
        addMessage("bot", "Please enter a destination first so Atlas can create a travel plan.");
        return;
    }

    const planText = buildTravelPlan(destination, people, budget, days);
    addMessage("bot", planText);
}

function buildTravelPlan(destination, people, budget, days) {
    const lowerDestination = destination.toLowerCase();

    const baseItineraries = {
        goa: [
            "Baga Beach and Calangute Beach",
            "Dudhsagar Falls and spice plantation tour",
            "Old Goa churches, Panjim Market, evening cruise"
        ],
        manali: [
            "Hadimba Temple and Old Manali walk",
            "Solang Valley adventure and valley views",
            "Mall Road, Vashisht hot springs, cafés"
        ],
        jaipur: [
            "Amber Fort, Jal Mahal and city walk",
            "City Palace, Jantar Mantar, Hawa Mahal",
            "Markets, local lunch, sunset at Nahargarh Fort"
        ],
        mumbai: [
            "Gateway of India, Colaba Causeway and Marine Drive",
            "Elephanta Caves or art districts, Bandra street food",
            "Juhu Beach, ISKCON Temple and local markets"
        ],
        kerala: [
            "Fort Kochi, Chinese fishing nets and café walk",
            "Houseboat cruise in Alleppey backwaters",
            "Munnar tea gardens, spice plantation and hills"
        ],
        udaipur: [
            "City Palace, Lake Pichola and boat ride",
            "Saheliyon ki Bari, Jagdish Temple and local bazaar",
            "Monsoon Palace sunset and lakeside relaxation"
        ],
        shimla: [
            "The Ridge, Christ Church and Mall Road",
            "Kufri day trip and pine forest walk",
            "Jakhu Temple, Viceregal Lodge and mountain views"
        ],
        rishikesh: [
            "Laxman Jhula, Ram Jhula and riverfront cafés",
            "White-water rafting and Triveni Ghat evening aarti",
            "Yoga session, Beatles Ashram and local markets"
        ],
        ooty: [
            "Ooty Lake boat ride and Botanical Garden",
            "Nilgiri Mountain Railway to Coonoor and tea estates",
            "Doddabetta Peak, flower show and hill relaxation"
        ],
        andaman: [
            "Radhanagar Beach day and beach relaxation",
            "Snorkeling at Elephant Beach or Neil Island",
            "Cellular Jail visit, local market and light show"
        ]
    };

    const chosenCity = Object.keys(baseItineraries).find(city => lowerDestination.includes(city));
    const itinerary = chosenCity ? baseItineraries[chosenCity] : [
        "Explore the destination highlights",
        "Visit local attractions and try regional food",
        "Relax and enjoy the local atmosphere"
    ];

    let itineraryText = `Here is your ${days}-day plan for ${destination}:<br>`;
    for (let day = 1; day <= days; day += 1) {
        const activity = itinerary[(day - 1) % itinerary.length];
        itineraryText += `<br><strong>Day ${day}:</strong><br>- ${activity}`;
    }

    const travelAmount = Math.round(budget * 0.25);
    const hotelAmount = Math.round(budget * 0.35);
    const foodAmount = Math.round(budget * 0.2);
    const activitiesAmount = Math.round(budget * 0.2);

    const perPersonDay = people > 0 ? budget / (people * days) : budget;
    let hotelCategory = "Mid-range";
    if (perPersonDay < 2500) {
        hotelCategory = "Budget";
    } else if (perPersonDay >= 5000) {
        hotelCategory = "Luxury";
    }

    const budgetText = `<br><br><strong>Estimated budget breakdown (sample):</strong><br>` +
        `• Travel: ₹${travelAmount}<br>` +
        `• Hotel: ₹${hotelAmount}<br>` +
        `• Food: ₹${foodAmount}<br>` +
        `• Activities: ₹${activitiesAmount}`;

    const hotelText = `<br><br><strong>Suggested hotel category:</strong><br>${hotelCategory}`;

    return `${itineraryText}${budgetText}${hotelText}`;
}

const chatForm = document.getElementById("chatForm");
if (chatForm) {
    chatForm.addEventListener("submit", sendMessage);
}
