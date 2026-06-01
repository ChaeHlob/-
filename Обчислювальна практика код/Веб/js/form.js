// Оголошення константних маркерів ключів для ізольованого збереження даних у Web Storage
const DRAFT_KEY = 'portfolioContactDraft';
const SUBMISSION_KEY = 'portfolioContactData';

// Перевірка відповідності строковим патернам електронної пошти (регулярний вираз)
function isEmailValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Допоміжна функція безпечного виведення текстових повідомлень про помилки
function showError(element, message) {
    if (element) {
        element.textContent = message;
    }
}

// Процедура безпечного вилучення та парсингу збережених рядків JSON
function getSavedDraft() {
    try {
        return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    } catch {
        // Повернення порожнього об'єкта у разі пошкодження структури даних у сховищі
        return {};
    }
}

// Головна функція підключення та ведення життєвого циклу форми зворотного зв'язку
export function initForm() {
    const contactForm = document.getElementById('contactForm');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const statusMessage = document.getElementById('formStatus');

    // Захисний блок: зупинка скрипту в разі невідповідності структури форми
    if (!contactForm || !emailInput || !messageInput || !statusMessage) {
        return;
    }

    // Фаза відновлення стану: автоматичне заповнення форми даними з чернетки сховища
    const savedDraft = getSavedDraft();
    emailInput.value = savedDraft.email || '';
    messageInput.value = savedDraft.message || '';

    // Відстеження поточної активності введення для динамічного автозбереження стану
    contactForm.addEventListener('input', () => {
        const draft = {
            email: emailInput.value,
            message: messageInput.value
        };

        // Запис серіалізованого об'єкта чернетки під час кожного введення символу
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
        // Очищення загального статусу форми для покращення UX
        statusMessage.textContent = '';
    });

    // Реєстрація та перехоплення фінальної події надсилання форми (submit)
    contactForm.addEventListener('submit', (event) => {
        // Зупинка стандартної синхронної відправки форми браузером із перезавантаженням сторінки
        event.preventDefault();

        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        let isValid = true;

        // Скидання попередніх станів помилок перед новою ітерацією перевірки
        showError(emailError, '');
        showError(messageError, '');
        statusMessage.textContent = '';

        // Перевірка валідності структури поштової адреси
        if (!isEmailValid(email)) {
            showError(emailError, 'Введіть коректну email-адресу.');
            isValid = false;
        }

        // Перевірка бізнес-правила мінімального обсягу корисного тексту повідомлення
        if (message.length < 10) {
            showError(messageError, 'Повідомлення має містити щонайменше 10 символів.');
            isValid = false;
        }

        // Переривання процесу відправки в разі виявлення невідповідностей
        if (!isValid) {
            statusMessage.textContent = 'Перевірте поля форми.';
            statusMessage.style.color = '#b3263a'; // Встановлення сигнального колірного тону помилки
            return;
        }

        // Фіксація успішного відправлення: збереження фінального пакета даних з міткою часу
        localStorage.setItem(SUBMISSION_KEY, JSON.stringify({
            email,
            message,
            sentAt: new Date().toISOString()
        }));
        
        // Очищення проміжного сховища чернетки, оскільки дані успішно оброблені
        localStorage.removeItem(DRAFT_KEY);

        // Повне очищення полів форми та скидання стану елементів
        contactForm.reset();
        statusMessage.style.color = ''; // Повернення до стандартного колірного оформлення тексту
        statusMessage.textContent = 'Повідомлення успішно надіслано!';
    });
}