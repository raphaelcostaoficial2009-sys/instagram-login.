document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".login-form");
    const userInput = document.querySelector("#username");
    const passInput = document.querySelector("#password");
    const errorBox = document.querySelector(".error-message");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); // impede envio real

        let username = userInput.value.trim();
        let password = passInput.value.trim();

        if (username === "" || password === "") {
            showError("Preencha todos os campos.");
            return;
        }

        if (password.length < 6) {
            showError("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        // Simulação de login
        showError(""); // limpa
        form.classList.add("loading");

        setTimeout(() => {
            form.classList.remove("loading");
            alert("Login simulado com sucesso!");
        }, 1200);
    });

    function showError(msg) {
        errorBox.textContent = msg;
        errorBox.style.display = msg ? "block" : "none";
    }

});
