// ===== НАВИГАЦИЯ =====
const navbar = document.getElementById('navbar');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

if (navbar && burger && navLinks) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

// ===== МЕНЮ (только если есть на странице) =====
const menuGrid = document.getElementById('menuGrid');
const tabs = document.querySelectorAll('.menu-tab');

if (menuGrid && tabs.length > 0) {
    function renderMenu(category) {
        const filtered = category === 'all'
            ? menuData
            : menuData.filter(i => i.cat === category);

        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-item">
                <div class="menu-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.desc}</p>
                    ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
                </div>
                <div class="menu-price">${item.price}</div>
            </div>
        `).join('');
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.dataset.cat);
        });
    });
    renderMenu('all');
}

// ===== ФОРМА БРОНИРОВАНИЯ (Formspree) =====
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    // Установка минимальной даты
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        dateInput.min = now.toISOString().slice(0, 16);
    }

    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // Останавливаем перезагрузку страницы
        
        const status = document.getElementById('formStatus');
        const btn = document.getElementById('submitBtn');
        
        // Сохраняем текущий текст кнопки и меняем на "Отправка..."
        const originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = 'Отправка...';
        
        try {
            // Отправляем данные через Fetch API
            const formData = new FormData(bookingForm);
            const response = await fetch(bookingForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Успешная отправка
                status.textContent = '✓ Спасибо! Мы свяжемся с вами для подтверждения.';
                status.style.color = 'var(--green-dark)';
                status.classList.add('show');
                
                bookingForm.reset(); // Очищаем форму
                
                // Прячем сообщение через 6 секунд
                setTimeout(() => status.classList.remove('show'), 6000);
            } else {
                throw new Error('Ошибка сервера');
            }
        } catch (err) {
            // Ошибка отправки
            console.error(err);
            status.textContent = '✗ Ошибка отправки. Позвоните нам: +7 (495) 123-45-67';
            status.style.color = 'var(--red)';
            status.classList.add('show');
        } finally {
            // Возвращаем кнопку в исходное состояние
            btn.disabled = false;
            btn.innerHTML = originalText;
        }
    });
}

// Минимальная дата
const dateInput = document.getElementById('date');
if (dateInput) {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    dateInput.min = now.toISOString().slice(0, 16);
}

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));