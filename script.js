
const form = document.getElementById('repairForm');
const messageDiv = document.getElementById('formMessage');

function showMessage(text, isError = false) {
    messageDiv.textContent = text;
    messageDiv.className = 'message-status';
    if (isError) {
        messageDiv.classList.add('error');
    } else {
        messageDiv.classList.add('success');
    }
    
    setTimeout(() => {
        if (messageDiv) {
            messageDiv.style.transition = '0.3s';
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                if (messageDiv) {
                    messageDiv.textContent = '';
                    messageDiv.className = 'message-status';
                    messageDiv.style.opacity = '1';
                }
            }, 300);
        }
    }, 5000);
}

function validateForm(name, phone) {
    if (!name || name.trim().length < 2) {
        showMessage('❌ Пожалуйста, укажите корректное имя (минимум 2 буквы)', true);
        return false;
    }
    const phoneRegex = /^[\+\d\s\-\(\)]{8,20}$/;
    if (!phone || !phoneRegex.test(phone.trim())) {
        showMessage('❌ Введите действующий номер телефона (от 8 до 20 символов, цифры и +)', true);
        return false;
    }
    return true;
}

async function sendRequest(formDataObj) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Заявка отправлена:', formDataObj);
            resolve(true);
        }, 700);
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const deviceSelect = document.getElementById('device');
    const problemTextarea = document.getElementById('problem');
    
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const device = deviceSelect.value;
    const problem = problemTextarea.value.trim();
    
    if (!validateForm(name, phone)) {
        return;
    }
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = '⏳ Отправка...';
    messageDiv.textContent = '';
    
    const requestData = {
        name: name,
        phone: phone,
        device: device,
        problem: problem || "не указано",
        timestamp: new Date().toLocaleString()
    };
    
    try {
        const success = await sendRequest(requestData);
        if (success) {
            showMessage(`✅ Спасибо, ${name}! Ваша заявка принята. Мастер перезвонит вам в ближайшее время.`, false);
            form.reset();
        } else {
            showMessage('⚠️ Ошибка сервера, попробуйте позвонить по телефону', true);
        }
    } catch (err) {
        console.error(err);
        showMessage('❌ Не удалось отправить заявку. Проверьте соединение или позвоните нам.', true);
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = originalText;
    }
});

const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('click', () => {
        const phoneSpan = item.querySelector('span:last-child');
        if (phoneSpan && phoneSpan.innerText.includes('+7')) {
            const phoneNumber = phoneSpan.innerText;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(phoneNumber).then(() => {
                    const toast = document.createElement('div');
                    toast.textContent = '📋 Номер скопирован!';
                    toast.style.position = 'fixed';
                    toast.style.bottom = '20px';
                    toast.style.left = '50%';
                    toast.style.transform = 'translateX(-50%)';
                    toast.style.backgroundColor = '#1f6392';
                    toast.style.color = 'white';
                    toast.style.padding = '10px 20px';
                    toast.style.borderRadius = '40px';
                    toast.style.fontSize = '0.9rem';
                    toast.style.zIndex = '1000';
                    toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                    document.body.appendChild(toast);
                    setTimeout(() => toast.remove(), 2000);
                }).catch(() => {});
            } else {
                alert('Телефон: ' + phoneNumber);
            }
        } else if (phoneSpan && phoneSpan.innerText.includes('WhatsApp')) {
            alert('Напишите нам в WhatsApp: +7 (495) 123-45-67');
        }
    });
});

const footerPar = document.querySelector('.footer p');
if (footerPar) {
    footerPar.innerText = footerPar.innerText.replace('2025', new Date().getFullYear());
}

console.log('Сайт по ремонту техники загружен | ТехМастер всегда рядом');