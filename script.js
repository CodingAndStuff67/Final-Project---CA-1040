let signUpKey = {};

function loadSignups() {
    let saved = localStorage.getItem("HLWWSignups");
    if (saved === null) {
        return {};
    }
    return JSON.parse(saved);
}

function saveSignups() {
    localStorage.setItem("HLWWSignups", JSON.stringify(signUpKey));
}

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

function signUp(eventId, name, email) {
    if (signUpKey[eventId] === undefined) {
        signUpKey[eventId] = [];
    }
    let list = signUpKey[eventId];

    let spotsleft = document.querySelector(`.spots-left-${eventId}`);
    let maxspots = parseInt(spotsleft.dataset.max);

    if (list.length >= maxspots) {
        return "Sorry, this event is full.";
    }

    if (list.some(entry => entry.email === email)) {
        return "You have already signed up for this event.";
    }

    list.push({ name, email });

    saveSignups();
    updateEventCard(eventId);
    return "You have successfully signed up for this event.";
}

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

            let messageBox = form.closest(".event-card").querySelector(".signup-message");
            messageBox.textContent = message;
        });
    });
});