// Массив с данными о тиграх
const tigersData = [
    {
        name: "Мачли (Королева)",
        desc: "Самая известная тигрица в мире. Победила 4-метрового крокодила.",
        img: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Мачли_(тигрица)"
    },
    {
        name: "Шерхан",
        desc: "Знаменитый персонаж Киплинга. Символ силы и хитрости.",
        img: "https://images.unsplash.com/photo-1518715303843-586e350765b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Шерхан"
    },
    {
        name: "Амур",
        desc: "Тигр из сафари-парка, который подружился с козлом Тимуром.",
        img: "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Амур_и_Тимур"
    },
    {
        name: "Чампаватская тигрица",
        desc: "Печально известная тигрица-людоед, вошедшая в историю.",
        img: "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Чампаватская_тигрица"
    },
    {
        name: "Тони (Tony the Tiger)",
        desc: "Легендарный амурский тигр из зоопарка Сан-Диего, звезда документальных фильмов.",
        img: "https://images.unsplash.com/photo-1549480017-d76466a4b7e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Tony_the_Tiger"
    },
    {
        name: "Бачи (Победитель)",
        desc: "Знаменитый бенгальский тигр из национального парка Рантхамбор, Индия.",
        img: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Бенгальский_тигр"
    },
    {
        name: "Золотой Табби",
        desc: "Редкий золотистый тигр с уникальным окрасом. Встречается 1 на 10000.",
        img: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Золотой_тигр"
    },
    {
        name: "Сундарбанский тигр",
        desc: "Хищник из мангровых лесов Бангладеш. Умеет плавать и охотиться в воде.",
        img: "https://images.unsplash.com/photo-1615963244664-5b845b2025ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        wiki: "Сундарбанский_тигр"
    }
];

// Находим место в HTML, куда будем вставлять карточки
const container = document.getElementById("node_for_insert");

// Проходимся по каждому тигру и создаем HTML код
tigersData.forEach(tiger => {
    // Создаем элемент (колонка)
    const col = document.createElement("div");
    col.className = "col-lg-4 col-md-6 mb-4";

    // Внутренний HTML карточки (Bootstrap Card)
    col.innerHTML = `
        <div class="card h-100 shadow-sm">
            <img src="${tiger.img}" class="card-img-top" alt="${tiger.name}">
            <div class="card-body text-center">
                <h5 class="card-title fw-bold">${tiger.name}</h5>
                <p class="card-text">${tiger.desc}</p>
                <button type="submit" name="q" value="${tiger.name} тигр" class="btn btn-warning w-100">
                    Узнать больше
                </button>
            </div>
        </div>
    `;

    // Добавляем созданную карточку на страницу
    container.appendChild(col);
});