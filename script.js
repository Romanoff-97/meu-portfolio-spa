/* =========================================
   1. TROCA DE TEMA (DARK/LIGHT MODE)
   ========================================= */

const themeToggleBtn = document.getElementById('theme-toggle');
const rootElement = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    rootElement.setAttribute('data-theme', 'dark');
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = rootElement.getAttribute('data-theme');

        if (currentTheme === 'dark') {
            rootElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            rootElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}

/* =========================================
   2. COPIAR E-MAIL DIRETO
   ========================================= */

const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.dataset.email || 'nscidreira@hotmail.com';
        try {
            await navigator.clipboard.writeText(email);
            copyEmailBtn.textContent = 'Copiado!';
            setTimeout(() => {
                copyEmailBtn.textContent = 'Copiar e-mail';
            }, 2200);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    });
}

/* =========================================
   3. VALIDAÇÃO DE FORMULÁRIO, MAILTO E MODAL
   ========================================= */

const form = document.getElementById('contact-form');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const msgInput = document.getElementById('mensagem');

const modal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clearError(inputElement) {
    inputElement.parentElement.classList.remove('invalid');
}

function showError(inputElement) {
    inputElement.parentElement.classList.add('invalid');
}

function closeModal() {
    if (modal) {
        modal.classList.remove('show');
    }
}

if (form && nomeInput && emailInput && msgInput) {
    form.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const mensagem = msgInput.value.trim();

        let isFormValid = true;

        if (nome === '') {
            showError(nomeInput);
            isFormValid = false;
        } else {
            clearError(nomeInput);
        }

        if (email === '' || !emailRegex.test(email)) {
            showError(emailInput);
            isFormValid = false;
        } else {
            clearError(emailInput);
        }

        if (mensagem === '') {
            showError(msgInput);
            isFormValid = false;
        } else {
            clearError(msgInput);
        }

        if (isFormValid) {
            const subject = encodeURIComponent(`Contato via Portfólio — ${nome}`);
            const body = encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`);
            window.location.href = `mailto:nscidreira@hotmail.com?subject=${subject}&body=${body}`;

            if (modal) {
                modal.classList.add('show');
            }
            form.reset();
        }
    });

    nomeInput.addEventListener('input', () => clearError(nomeInput));
    emailInput.addEventListener('input', () => clearError(emailInput));
    msgInput.addEventListener('input', () => clearError(msgInput));
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

window.addEventListener('click', (evento) => {
    if (evento.target === modal) {
        closeModal();
    }
});

window.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && modal && modal.classList.contains('show')) {
        closeModal();
    }
});

/* =========================================
   4. ANO DINÂMICO NO RODAPÉ
   ========================================= */

const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}
