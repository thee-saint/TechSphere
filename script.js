// SECTION 1: DARK MODE AND LIGHT MODE
// Allows visitors to switch between dark and light themes.

// Selects the theme button from the HTML
const themeBtn = document.getElementById("themeBtn");

// Adds a click event to the button
themeBtn.addEventListener("click", function() {

    // Adds or removes the light-mode class from the body
    document.body.classList.toggle("light-mode");

    // Checks which theme is currently active
    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "Dark Mode";

    } else {

        themeBtn.textContent = "Light Mode";

    }

});


// SECTION 2: TECHNOLOGY TOPIC SEARCH
// Allows visitors to search for specific technology topics.

// Selects the search input
const searchInput = document.getElementById("searchInput");

// Selects all technology cards
const topicCards = document.querySelectorAll(".topic-card");

// Detects when a visitor types something
searchInput.addEventListener("input", function() {

    // Gets the text entered by the visitor
    const searchText = searchInput.value.toLowerCase();

    // Checks each technology card
    topicCards.forEach(function(card) {

        // Gets the text inside the current card
        const cardText = card.textContent.toLowerCase();

        // Checks whether the card matches the search
        if (cardText.includes(searchText)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// SECTION 3: CONTACT FORM VALIDATION
// Checks the contact form before displaying a success message.

// Selects the contact form
const contactForm = document.getElementById("contactForm");

// Selects the response paragraph
const formResponse = document.getElementById("formResponse");

// Detects when the form is submitted
contactForm.addEventListener("submit", function(event) {

    // Prevents the page from refreshing
    event.preventDefault();

    // Gets the visitor's name and removes extra spaces
    const name = document.getElementById("name").value.trim();

    // Gets the visitor's email
    const email = document.getElementById("email").value.trim();

    // Gets the visitor's message
    const message = document.getElementById("message").value.trim();

    // Checks whether all fields contain information
    if (name === "" || email === "" || message === "") {

        formResponse.textContent = "Please fill in all fields.";

    } else {

        // Displays a success message
        formResponse.textContent = "Thank you, " + name + "! Your message has been received.";

        // Clears the form after submission
        contactForm.reset();

    }

});