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

// ===== ФОРМА БРОНИРОВАНИЯ (Formspree с отладкой) =====
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        dateInput.min = now.toISOString().slice(0, 16);
    }

    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const status = document.getElementById('formStatus');
        const btn = document.getElementById('submitBtn');
        const originalText = btn.innerHTML;
        
        btn.disabled = true;
        btn.innerHTML = 'Отправка...';
        
        try {
            const formData = new FormData(bookingForm);
            const response = await fetch(bookingForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            
            // Если сервер вернул ошибку, читаем её текст
            if (!response.ok) {
                const errorData = await response.json();
                console.error('Ошибка от Formspree:', errorData);
                throw new Error(errorData.errors ? errorData.errors[0].message : 'Неизвестная ошибка');
            }
            
            // Успех
            status.textContent = '✓ Спасибо! Мы свяжемся с вами для подтверждения.';
            status.style.color = 'var(--green-dark)';
            status.classList.add('show');
            bookingForm.reset();
            setTimeout(() => status.classList.remove('show'), 6000);
            
        } catch (err) {
            console.error('Полная ошибка:', err);
            status.textContent = '✗ Ошибка: ' + err.message; // Покажем текст ошибки на сайте
            status.style.color = 'var(--red)';
            status.classList.add('show');
        } finally {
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