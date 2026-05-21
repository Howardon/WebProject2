document.addEventListener('DOMContentLoaded', () => {

    const categoryTranslations = {
        main: "Основні страви",
        pizza: "Піца",
        soup: "Супи",
        salad: "Салати",
        dessert: "Десерти",
        drink: "Безалкогольні напої",
        alcohol: "Алкогольні напої"
    };

    const categoryOrder = {
        soup: 1,
        salad: 2,
        main: 3,
        pizza: 4,
        dessert: 5,
        drink: 6,
        alcohol: 7
    };

    function showNotification(message, type = 'default') {
        const container = document.getElementById('notification-container');
        const toast = document.createElement('div');
        toast.classList.add('toast');
        if (type !== 'default') toast.classList.add(type);
        toast.textContent = message;

        container.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }

    const clockElement = document.getElementById('clock');
    setInterval(() => {
        const now = new Date();
        clockElement.textContent = now.toLocaleTimeString('uk-UA');
    }, 1000);

    document.getElementById('navigator-info').textContent = `Браузер: ${navigator.userAgent.split(' ')[0]}`;

    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.page-section');
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            sections.forEach(sec => sec.classList.remove('active'));
            navButtons.forEach(b => b.classList.remove('active'));

            const targetBtn = e.target.closest('.nav-btn');
            const targetId = targetBtn.getAttribute('data-target');

            document.getElementById(targetId).classList.add('active');
            targetBtn.classList.add('active');
        });
    });

    const dishes = [
        { id: 1, name: "Стейк Рібай", price: 450, category: "main", desc: "Соковитий стейк прожарки Medium.", ingredients: "Яловичина (Рібай), спеції, оливкова олія", weight: "350 г", img: "img/steak-ribeye.jpg" },
        { id: 2, name: "Салат Цезар", price: 210, category: "salad", desc: "Класичний салат з куркою.", ingredients: "Куряче філе, айсберг, чері, перепелині яйця, пармезан, соус Цезар", weight: "250 г", img: "img/caesar-salad.jpg" },
        { id: 3, name: "Лимонад М'ятний", price: 85, category: "drink", desc: "Освіжаючий цитрусовий напій.", ingredients: "Лимонний фреш, м'ята, содова, сироп, лід", weight: "400 мл", img: "img/mint-lemonade.jpg" },
        { id: 4, name: "Паста Карбонара", price: 280, category: "main", desc: "Італійська паста з беконом.", ingredients: "Спагеті, гуанчіале (бекон), жовтки, пекоріно, чорний перець", weight: "300 г", img: "img/pasta-carbonara.jpg" },
        { id: 5, name: "Борщ Український", price: 150, category: "soup", desc: "Традиційний борщ.", ingredients: "Бульйон, буряк, капуста, картопля, м'ясо, сметана, сало, часник", weight: "350 г", img: "img/ukrainian-borsch.jpg" },
        { id: 6, name: "Грибний крем-суп", price: 140, category: "soup", desc: "Ніжний суп з печериць.", ingredients: "Печериці, вершки, цибуля, грінки", weight: "300 г", img: "img/mushroom-soup.jpg" },
        { id: 7, name: "Тірамісу", price: 160, category: "dessert", desc: "Класичний десерт.", ingredients: "Маскарпоне, saвоярді, еспресо, какао", weight: "150 г", img: "img/tiramisu.jpg" },
        { id: 8, name: "Грецький салат", price: 190, category: "salad", desc: "Свіжий овочевий салат.", ingredients: "Огірки, томати, болгарський перець, оливки, сир фета, оливкова олія", weight: "250 г", img: "img/greek-salad.jpg" },
        { id: 9, name: "Пиво крафтове", price: 90, category: "alcohol", desc: "Світле нефільтроване пиво.", ingredients: "Вода, солод, хміль, дріжджі", weight: "500 мл", img: "img/craft-beer.jpg" },
        { id: 10, name: "Вино червоне сухе", price: 150, category: "alcohol", desc: "Келих насиченого вина.", ingredients: "Виноград сорту Каберне Совіньйон", weight: "150 мл", img: "img/red-wine.jpg" },
        { id: 11, name: "Еспресо", price: 50, category: "drink", desc: "Міцна класична кава.", ingredients: "Зерна арабіки 100%, вода", weight: "30 мл", img: "img/espresso.jpg" },
        { id: 12, name: "Капучино", price: 65, category: "drink", desc: "Кава з молочною пінкою.", ingredients: "Еспресо, збите молоко", weight: "180 мл", img: "img/cappuccino.jpg" },
        { id: 13, name: "Лате", price: 70, category: "drink", desc: "Легкий кавовий напій.", ingredients: "Еспресо, гаряче молоко, трохи пінки", weight: "250 мл", img: "img/latte.jpg" },
        { id: 14, name: "Піца Пепероні", price: 260, category: "pizza", desc: "Пікантна піца.", ingredients: "Тісто, томатний соус, моцарела, ковбаса пепероні", weight: "450 г", img: "img/pizza-pepperoni.jpg" },
        { id: 15, name: "Піца 4 сири", price: 290, category: "pizza", desc: "Вишукана сирна піца.", ingredients: "Тісто, вершковий соус, моцарела, дорблю, пармезан, чедер", weight: "450 г", img: "img/pizza-4-cheese.jpg" },
        { id: 16, name: "Сік Апельсиновий", price: 55, category: "drink", desc: "Натуральний сік.", ingredients: "Апельсини 100%", weight: "250 мл", img: "img/orange-juice.jpg" },
        { id: 17, name: "Сік Яблучний", price: 50, category: "drink", desc: "Освітлений сік.", ingredients: "Яблука 100%", weight: "250 мл", img: "img/apple-juice.jpg" },
        { id: 18, name: "Сік Вишневий", price: 60, category: "drink", desc: "Насичений сік.", ingredients: "Вишня, цукровий сироп", weight: "250 мл", img: "img/cherry-juice.webp" },
        { id: 19, name: "Солянка м'ясна", price: 165, category: "soup", desc: "Густий наваристий суп з копченостями.", ingredients: "Копчені ковбаски, яловичина, солені огірки, оливки, лимон, сметана", weight: "350 г", img: "img/solyanka.jpg" },
        { id: 20, name: "Лосось на грилі", price: 380, category: "main", desc: "Стейк червоної риби з лимоном.", ingredients: "Філе лосося, лимон, розмарин, спеції", weight: "200 г", img: "img/grilled-salmon.jpg" },
        { id: 21, name: "Качка з яблуками", price: 340, category: "main", desc: "Запечене філе качки з карамелізованими яблуками.", ingredients: "Качине філе, яблука, мед, кориця", weight: "300 г", img: "img/duck-apples.jpg" },
        { id: 22, name: "Піца Маргарита", price: 220, category: "pizza", desc: "Класична італійська піца.", ingredients: "Тісто, томатний соус, моцарела, свіжий базилік", weight: "400 г", img: "img/pizza-margarita.jpg" },
        { id: 23, name: "Піца Гавайська", price: 270, category: "pizza", desc: "Піца з шинкою та ананасами.", ingredients: "Тісто, томатний соус, моцарела, шинка, консервовані ананаси", weight: "450 г", img: "img/pizza-hawaii.jpg" },
        { id: 24, name: "Мохіто безалкогольний", price: 95, category: "drink", desc: "Освіжаючий напій з лаймом.", ingredients: "Лайм, м'ята, тростинний цукор, содова, лід", weight: "400 мл", img: "img/mojito.jpg" },
        { id: 25, name: "Кока-Кола", price: 45, category: "drink", desc: "Класична газована вода.", ingredients: "Газована вода, сироп", weight: "330 мл", img: "img/coca-cola.jpg" },
        { id: 26, name: "Вино біле сухе", price: 160, category: "alcohol", desc: "Келих легкого білого вина.", ingredients: "Виноград сорту Шардоне", weight: "150 мл", img: "img/white-wine.jpg" },
        { id: 27, name: "Чизкейк Нью-Йорк", price: 155, category: "dessert", desc: "Ніжний сирний десерт.", ingredients: "Крем-сир, вершки, пісочна основа, ваніль", weight: "150 г", img: "img/cheesecake.jpg" },
        { id: 28, name: "Штрудель з яблуками", price: 130, category: "dessert", desc: "Гарячий листковий десерт з морозивом.", ingredients: "Листкове тісто, яблука, родзинки, кориця, кулька морозива", weight: "200 г", img: "img/strudel.jpg" },
        { id: 29, name: "Салат з морепродуктами", price: 280, category: "salad", desc: "Легкий салат з міксом морепродуктів.", ingredients: "Мікс салату, креветки, мідії, кальмари, лимонна заправка", weight: "230 г", img: "img/seafood-salad.jpg" },
        { id: 30, name: "Сирний крем-суп", price: 170, category: "soup", desc: "Ніжний крем-суп з кількох видів сиру.", ingredients: "Сир чедер, вершки, картопля, пармезан, грінки", weight: "300 г", img: "img/cheese-soup.jpg" }
    ];

    const dishesContainer = document.getElementById('dishes-container');

    const commentNode = document.createComment(" Початок ініціалізації кошика ");
    document.body.appendChild(commentNode);

    let cart = JSON.parse(localStorage.getItem('rest_cart')) || [];

    function saveCart() {
        localStorage.setItem('rest_cart', JSON.stringify(cart));
    }

    function updateMenuButtonsUI() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            const dishId = parseInt(btn.getAttribute('data-id'));
            const isInCart = cart.some(item => item.id === dishId);

            if (isInCart) {
                btn.textContent = "- З кошика";
                btn.style.background = "#e74c3c";
            } else {
                btn.textContent = "+ У кошик";
                btn.style.background = "var(--accent)";
            }
        });
    }

    function renderDishes(data) {
        dishesContainer.innerHTML = '';
        if (data.length === 0) {
            dishesContainer.innerHTML = '<p>Страв не знайдено.</p>';
            return;
        }

        data.forEach(dish => {
            const card = document.createElement('div');
            card.classList.add('dish-card');
            card.innerHTML = `
                <img src="${dish.img}" alt="Фото страви">
                <h3>${dish.name}</h3>
                <p>Ціна: <strong>${dish.price} грн</strong></p>
                <button class="add-to-cart-btn" data-id="${dish.id}">+ У кошик</button>
                <button class="details-btn" data-id="${dish.id}">Деталі</button>
            `;
            dishesContainer.appendChild(card);
        });

        updateMenuButtonsUI();
    }

    let currentCategory = 'all';
    let currentSearchTerm = '';

    function applyFilters() {
        let filtered = dishes;
        if (currentCategory !== 'all') {
            filtered = filtered.filter(dish => dish.category === currentCategory);
        }
        if (currentSearchTerm !== '') {
            filtered = filtered.filter(dish => dish.name.toLowerCase().includes(currentSearchTerm));
        }

        filtered.sort((a, b) => {
            if (categoryOrder[a.category] !== categoryOrder[b.category]) {
                return categoryOrder[a.category] - categoryOrder[b.category];
            }
            return a.id - b.id;
        });

        renderDishes(filtered);
    }

    document.getElementById('search-input').addEventListener('input', (e) => {
        currentSearchTerm = e.target.value.toLowerCase();
        applyFilters();
    });

    document.getElementById('category-widget').addEventListener('click', (e) => {
        if (e.target.classList.contains('cat-btn')) {
            document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            applyFilters();
        }
    });

    applyFilters();

    const modal = document.getElementById('dish-modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-add-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            const dish = dishes.find(d => d.id === id);
            if (!dish) return;

            const cartIndex = cart.findIndex(item => item.id === dish.id);
            if (cartIndex === -1) {
                cart.push(dish);
            } else {
                cart.splice(cartIndex, 1);
            }
            saveCart();
            updateCartUI();
        }
    });

    dishesContainer.addEventListener('click', (e) => {
        const target = e.target;
        const card = target.closest('.dish-card');

        if (!card) return;

        const btnInCard = card.querySelector('.add-to-cart-btn');
        const id = parseInt(btnInCard.getAttribute('data-id'));
        const dish = dishes.find(d => d.id === id);

        if (!dish) return;

        if (target.classList.contains('add-to-cart-btn')) {
            const cartIndex = cart.findIndex(item => item.id === dish.id);
            if (cartIndex === -1) {
                cart.push(dish);
            } else {
                cart.splice(cartIndex, 1);
            }
            saveCart();
            updateCartUI();
        } else {
            modalBody.innerHTML = '';
            const ukrainianCategoryName = categoryTranslations[dish.category];
            const measureLabel = (dish.category === 'drink' || dish.category === 'alcohol') ? "Об'єм" : "Маса";

            const isInCart = cart.some(item => item.id === dish.id);
            const btnText = isInCart ? "- З кошика" : "+ У кошик";
            const btnBg = isInCart ? "background: #e74c3c;" : "";

            modalBody.innerHTML = `
                <div class="modal-split">
                    <div class="modal-img-wrapper">
                        <img src="${dish.img}" alt="${dish.name}">
                    </div>
                    <div class="modal-info">
                        <h2 style="color: var(--primary); margin-top: 0; font-size: 24px;">${dish.name}</h2>
                        <p><strong>Опис:</strong> ${dish.desc}</p>
                        <p><strong>Інгредієнти:</strong> ${dish.ingredients}</p>
                        <p><strong>${measureLabel}:</strong> ${dish.weight}</p>
                        <p style="margin-bottom: 20px;"><strong>Категорія:</strong> <span style="background: var(--primary); color: white; padding: 4px 10px; border-radius: 12px; font-size: 0.85em;">${ukrainianCategoryName}</span></p>
                        
                        <div style="border-top: 1px solid #d7ccc8; padding-top: 20px; margin-top: 20px; display: flex; align-items: center; justify-content: space-between;">
                            <h3 style="margin: 0;">Ціна: ${dish.price} грн</h3>
                            <button class="add-to-cart-btn modal-add-btn" data-id="${dish.id}" style="margin: 0; font-size: 16px; padding: 10px 20px; ${btnBg}">${btnText}</button>
                        </div>
                    </div>
                </div>
            `;
            modal.style.display = 'block';
            updateMenuButtonsUI();
        }
    });

    document.querySelector('.close-btn').addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // ОНОВЛЕНО: Закриття модального вікна при кліку на темний фон поза його межами
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    const cartContainer = document.getElementById('cart-container');
    const totalPriceEl = document.getElementById('total-price');
    const cartCountEl = document.getElementById('cart-count');

    function updateCartUI() {
        cartContainer.innerHTML = '';

        cart.forEach((item, index) => {
            cartContainer.insertAdjacentHTML('beforeend', `
                <div class="cart-item">
                    <span><strong>${item.name}</strong></span>
                    <span>${item.price} грн</span>
                    <button style="background: none; border: none; font-size: 16px; cursor: pointer;" onclick="removeFromCart(${index})">❌</button>
                </div>
            `);
        });

        const total = cart.reduce((sum, item) => sum + item.price, 0);
        totalPriceEl.textContent = total;
        cartCountEl.textContent = cart.length;

        updateMenuButtonsUI();
    }

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
    };

    updateCartUI();

    const orderForm = document.getElementById('order-form');
    const nameInput = document.getElementById('client-name');
    const phoneInput = document.getElementById('client-phone');
    const phoneWrapper = document.getElementById('phone-wrapper');
    const nameError = document.getElementById('name-error');
    const phoneError = document.getElementById('phone-error');

    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') {
            nameError.classList.remove('active');
            nameInput.style.borderColor = '#27ae60';
        } else {
            nameInput.style.borderColor = 'var(--accent)';
        }
    });

    phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
        const phoneRegex = /^\d{9}$/;
        if (e.target.value.length > 0 && !phoneRegex.test(e.target.value)) {
            phoneWrapper.style.borderColor = 'var(--accent)';
        } else if (phoneRegex.test(e.target.value)) {
            phoneWrapper.style.borderColor = '#27ae60';
            phoneError.classList.remove('active');
        }
    });

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        nameError.classList.remove('active');
        phoneError.classList.remove('active');
        nameInput.style.borderColor = '#d7ccc8';
        phoneWrapper.style.borderColor = '#d7ccc8';

        if (nameInput.value.trim() === '') {
            nameError.textContent = "Будь ласка, заповніть це поле";
            nameError.classList.add('active');
            nameInput.style.borderColor = 'var(--accent)';
            isValid = false;
        }

        const phoneRegex = /^\d{9}$/;
        if (!phoneRegex.test(phoneInput.value)) {
            phoneError.textContent = "Будь ласка, введіть 9 цифр номера";
            phoneError.classList.add('active');
            phoneWrapper.style.borderColor = 'var(--accent)';
            isValid = false;
        }

        if (!isValid) return;

        if (cart.length === 0) {
            showNotification("Ваш кошик порожній. Додайте страви перед замовленням!", "error");
            return;
        }

        showNotification("Дякуємо! Ваше замовлення успішно прийнято в обробку.", "success");
        cart = [];
        saveCart();
        updateCartUI();

        orderForm.reset();
        nameInput.style.borderColor = '#d7ccc8';
        phoneWrapper.style.borderColor = '#d7ccc8';
    });

    const aiToggleBtn = document.getElementById('ai-toggle-btn');
    const aiChatWindow = document.getElementById('ai-chat-window');
    const aiCloseBtn = document.getElementById('ai-close-btn');
    const aiSendBtn = document.getElementById('ai-send-btn');
    const aiInput = document.getElementById('ai-input');
    const aiMessages = document.getElementById('ai-messages');

    aiToggleBtn.addEventListener('click', () => {
        aiChatWindow.classList.toggle('hidden');
    });
    aiCloseBtn.addEventListener('click', () => {
        aiChatWindow.classList.add('hidden');
    });

    // 1. СТРУКТУРУЄМО "БАЗУ ДАНИХ" ПО КАТЕГОРІЯХ ДЛЯ ШІ
    const menuByCategory = {};
    dishes.forEach(d => {
        if (!menuByCategory[d.category]) {
            menuByCategory[d.category] = [];
        }
        menuByCategory[d.category].push(`- ${d.name} (${d.price} грн). Склад: ${d.ingredients}.`);
    });

    let formattedMenu = "";
    for (const [catCode, items] of Object.entries(menuByCategory)) {
        // Додаємо зрозумілі заголовки категорій для ШІ
        const catName = categoryTranslations[catCode] || catCode;
        formattedMenu += `\n[КАТЕГОРІЯ: ${catName}]\n` + items.join('\n') + '\n';
    }

    // 2. СИСТЕМНИЙ ПРОМПТ ЗІ СЦЕНАРІЯМИ (Few-Shot Prompting)
    const systemPrompt = `Ти — професійний, уважний та ввічливий віртуальний офіціант ресторану "FOR-REST".

ТВОЇ ГОЛОВНІ ПРАВИЛА:
1. Відповідай ВИКЛЮЧНО українською мовою.
2. Пропонуй ТІЛЬКИ те, що є в списку "МЕНЮ РЕСТОРАНУ". Не вигадуй назви чи інгредієнти.
3. РОЗРІЗНЯЙ СТРАВИ ТА НАПОЇ: Напої називай "напоями", а не "стравами".
4. АЛЕРГІЇ: Якщо клієнт має алергію (наприклад, на виноград, лактозу), УВАЖНО перевір склад. Запропонуй БЕЗПЕЧНУ альтернативу з ТІЄЇ Ж категорії (наприклад, інший алкоголь, якщо вино не підходить).
5. Відповідай коротко (1-3 речення).

МЕНЮ РЕСТОРАНУ:
${formattedMenu}

СЦЕНАРІЇ (ПРИКЛАДИ ТОГО, ЯК ТИ МАЄШ ВІДПОВІДАТИ):
Клієнт: Добрий день, я б хотів спочатку якийсь алкогольний напій, але в мене алергія на виноград.
Ти: Добрий день! Оскільки вино вам не підходить, можу запропонувати наше світле крафтове пиво, воно не містить винограду. Бажаєте додати його до замовлення?

Клієнт: Дайте мені суші.
Ти: Вибачте, але суші немає в нашому меню. Можливо, вас зацікавить лосось на грилі або салат з морепродуктами?

Клієнт: Я хочу піцу.
Ти: У нас є чотири види піци: Маргарита, Гавайська, Пепероні та 4 сири. Яку з них ви б хотіли скуштувати?`;

    let chatHistory = [
        { role: "system", content: systemPrompt }
    ];

    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('ai-msg', sender);
        msgDiv.textContent = text;
        aiMessages.appendChild(msgDiv);
        aiMessages.scrollTop = aiMessages.scrollHeight;
        return msgDiv;
    }

    async function sendToAI() {
        const userText = aiInput.value.trim();
        if (!userText) return;

        appendMessage(userText, 'user');
        aiInput.value = '';

        chatHistory.push({ role: "user", content: userText });

        const loadingMsg = appendMessage("Обмірковую...", 'bot');
        loadingMsg.classList.add('loading');

        try {
            const response = await fetch('http://127.0.0.1:1234/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: "local-model",
                    messages: chatHistory,
                    temperature: 0.2, // Трохи підняли температуру (0.2), щоб Gemma говорила природніше
                    max_tokens: 300
                })
            });

            if (!response.ok) throw new Error("Сервер LM Studio не відповідає.");

            const data = await response.json();
            const botReply = data.choices[0].message.content;

            loadingMsg.remove();
            appendMessage(botReply, 'bot');
            chatHistory.push({ role: "assistant", content: botReply });

        } catch (error) {
            loadingMsg.remove();
            appendMessage("Помилка підключення до ШІ. Перевірте LM Studio.", 'bot');
            console.error(error);
        }
    }

    aiSendBtn.addEventListener('click', sendToAI);
    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendToAI();
    });
});