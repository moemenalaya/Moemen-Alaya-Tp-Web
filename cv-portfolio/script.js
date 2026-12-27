// Mode sombre / clair
const darkMode = document.getElementById("darkMode");

darkMode.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkMode.textContent = "Mode clair";
    } else {
        darkMode.textContent = "Mode sombre";
    }
});

// Validation du formulaire
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Veuillez remplir tous les champs !";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "Votre message a été validé !";
        formMessage.style.color = "green";

        contactForm.reset();
    }
});
