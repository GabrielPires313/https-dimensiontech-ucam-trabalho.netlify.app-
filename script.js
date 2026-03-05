document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        validateForm();
    });

    function validateForm() {
        let isValid = true;
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");
        const privacy = document.getElementById("privacy");
        const successMessage = document.getElementById("successMessage");

        // Clear previous messages
        document.querySelectorAll(".error").forEach(error => error.textContent = "");
        successMessage.textContent = "";

        // Validação Nome
        if (name.value.length < 3) {
            document.getElementById("nameError").textContent = "Nome deve ter pelo menos 3 caracteres.";
            isValid = false;
        }

        // Validação E-mail
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            document.getElementById("emailError").textContent = "E-mail inválido.";
            isValid = false;
        }

        // Validação Telefone
        const phonePattern = /^<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mstyle mathcolor="#cc0000"><mtext>\d</mtext></mstyle><mn>2</mn></mrow><annotation encoding="application/x-tex">\d{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord text" style="color:#cc0000;"><span class="mord" style="color:#cc0000;">\d</span></span><span class="mord"><span class="mord">2</span></span></span></span></span> \d{4,5}-\d{4}$/; // Exemplo: (12) 34567-8901
        if (!phonePattern.test(phone.value)) {
            document.getElementById("phoneError").textContent = "Telefone deve estar no formato (XX) XXXXX-XXXX.";
            isValid = false;
        }

        // Validate Subject
        if (subject.value === "") {
            document.getElementById("subjectError").textContent = "Por favor, selecione um assunto.";
            isValid = false;
        }

        // Validate Message
        if (message.value.length < 10) {
            document.getElementById("messageError").textContent = "Mensagem deve ter pelo menos 10 caracteres.";
            isValid = false;
        }

        // Validate Privacy
        if (!privacy.checked) {
            document.getElementById("privacyError").textContent = "Você deve aceitar os termos de privacidade.";
            isValid = false;
        }

        // If form is valid, show success message
        if (isValid) {
            successMessage.textContent = "Dados enviados com sucesso!";
            form.reset(); // Reset form fields
        }
    }
});