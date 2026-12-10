// The signup key stores all the signup information

let signUpKey = {};

// this function loads the signups from local storage

function loadSignups() {
    let saved = localStorage.getItem("HLWWSignups");
    if (saved === null) {
        return {};
    }
    return JSON.parse(saved);
}

// this function saves the signup to local storage

function saveSignups() {
    localStorage.setItem("HLWWSignups", JSON.stringify(signUpKey));
}

// this function updates the event card with the local storage data

function updateEventCard(eventId) {
    const list = signUpKey[eventId] || [];

    let spotsleft = document.querySelector(`.spots-left-${eventId}`);
    let maxspots = parseInt(spotsleft.dataset.max);
    spotsleft.textContent = maxspots - list.length;

    let nameList = document.querySelector(`.signup-list-${eventId}`);
    nameList.textContent = "";
    list.forEach(entry => {
        let item = document.createElement("li");
        item.textContent = entry.name;
        nameList.appendChild(item);
    });

    let button = document.querySelector(`form[data-event="${eventId}"] button`);
    button.disabled = list.length >= maxspots;

}

// This function signs the user up for the event

function signUp(eventId, name, email) {
    // if no event ID key exists, set it to blank

    if (signUpKey[eventId] === undefined) {
        signUpKey[eventId] = [];
    }
    let list = signUpKey[eventId];

    let spotsleft = document.querySelector(`.spots-left-${eventId}`);
    let maxspots = parseInt(spotsleft.dataset.max);

    // if the event is full, prevent signup

    if (list.length >= maxspots) {
        return "Sorry, this event is full.";
    }

    // if they have already signed up with this email, prevent signup

    if (list.some(entry => entry.email === email)) {
        return "You have already signed up for this event.";
    }

    // if nothing fails, push the name and email

    list.push({ name, email });

    // after pushing, save the signups and update the event card, and return that the user has signed up

    saveSignups();
    updateEventCard(eventId);
    return "You have successfully signed up for this event.";
}

// This is where the functions are called from. It waits till the DOM is loaded, then begins operation
// It starts by loading signups, and updating the event card. It then waits for the submit button to be hit
// when it is, the default behavior is prevented, and it calls signup with the name and email.

document.addEventListener("DOMContentLoaded", () => {
    signUpKey = loadSignups();

    document.querySelectorAll(".event-signup").forEach(form => {
        updateEventCard(form.dataset.event);

        form.addEventListener("submit", event => {
            event.preventDefault();
            let message = signUp(
                form.dataset.event,
                form.elements.namedItem("name").value,
                form.elements.namedItem("email").value
            );

            let messageBox = form.closest(".card").querySelector(".signup-message");
            messageBox.textContent = message;
        });
    });
});