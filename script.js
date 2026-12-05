

function loadSignups() {

}

function saveSignups(name, email) {

}

function updateEventCard(eventId) {

}

function signUp(eventId, name, email) {
    saveSignups(name, email);
    updateEventCard(eventId);
}

// need to: 1: load saved inputs 2: listen for inputs | 3: save inputs | 4: reload the box when inputs given

document.addEventListener("DOMContentLoaded", () => {
    loadSignups();

    document.querySelectorAll(".event-signup").forEach(form => {
        form.addEventListener("submit", event => {
            event.preventDefault();
            signUp(
                form.dataset.event,
                form.elements.namedItem("name").value,
                form.elements.namedItem("email").value
            );
        });
    });
});