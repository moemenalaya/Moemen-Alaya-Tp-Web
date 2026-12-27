// Menu hamburger
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("active");
});

// Formulaire de réservation
const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const date = document.getElementById("date").value;
    const personnes = document.getElementById("personnes").value;

    const message = document.getElementById("message");

    if (nom === "" || date === "" || personnes === "" || Number(personnes) < 1) {
        message.textContent = "Veuillez remplir correctement tous les champs !";
        message.style.color = "red";
    }

    else {
        message.textContent = "Votre réservation a été enregistrée avec succès !";
        message.style.color = "green";

        reservationForm.reset();
    }
});
