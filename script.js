// Бургер-меню
const burger = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

if (burger) {
    burger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });
}

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
    });
});

// Модальные окна для персонажей
const modals = document.querySelectorAll('.modal');
const modalBtns = document.querySelectorAll('.character-btn');
const closeBtns = document.querySelectorAll('.modal-close');

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'flex';
}

function closeModal(modal) {
    if (modal) modal.style.display = 'none';
}

modalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal');
        if (modalId === 'gregory') openModal('modal-gregory');
        if (modalId === 'axinya') openModal('modal-axinya');
        if (modalId === 'natalia') openModal('modal-natalia');
        if (modalId === 'mikhail') openModal('modal-mikhail');
        if (modalId === 'petr') openModal('modal-petr');
    });
});

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const modal = btn.closest('.modal');
        closeModal(modal);
    });
});

// Закрытие модалки по клику вне контента
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target);
    }
});

// Галерея (карусель)
const gallery = document.getElementById('gallery');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (gallery && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        gallery.scrollBy({ left: -280, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        gallery.scrollBy({ left: 280, behavior: 'smooth' });
    });
}
//  Рандомные цитаты для главной страницы 
const quotesList = [
    "«Люди — что овцы: куда баран, туда и весь табун»",
    "«Земля - она как баба: сама не дается, ее отнять надо.»",
    "«Дорога-то у нас одна, да едут все по-разному…»",
    "«Терпи, казак, атаманом будешь!»",
    "«Умная у тебя голова, да дураку досталась!»",
    "«Слепой сказал: „Посмотрим“»",
    "«Побеждает только тот, кто твёрдо знает, за что он сражается, и верит в своё дело»",
    "«Не лазоревым алым цветом, а собачьей бесилой, дурнопьяном придорожным цветёт поздняя бабья любовь»",
    "«Плач в тяжёлую минуту — что дождь в майскую засуху»",
    "«Хуже всего на свете — это дожидаться и догонять»",
    "«Человек своей надеждой живёт»",
    "«В сущности, человеку надо очень немного, чтобы он был счастлив»",
    "«Умный сам поймет, а дураку... дураку что? Ему силком не вдолбишь»",
    "«Каждый дурак по-своему с ума сходит»",
    "«Сытый голодного не разумеет»",
    "«Баба — кошка: кто погладил — к тому и ластится»",
    "«В жизни не бывает так, чтобы всем равно жилось»",
    "«Свои неписанные законы диктует людям жизнь»",
    "«Человек своей надеждой живет»",
    "«В страшной и кровавой бане месилась история, перековывая казачью вольницу в новую, ещё неведомую жизнь»"
];

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotesList.length);
    return quotesList[randomIndex];
}

function updateRandomQuote() {
    const quoteElement = document.getElementById('randomQuote');
    if (quoteElement) {
        quoteElement.textContent = getRandomQuote();
    }
}

// Загружаем случайную цитату при открытии страницы
document.addEventListener('DOMContentLoaded', () => {
    updateRandomQuote();
    
    // Если есть кнопка "Новая цитата", вешаем на неё обработчик
    const newQuoteBtn = document.getElementById('newQuoteBtn');
    if (newQuoteBtn) {
        newQuoteBtn.addEventListener('click', updateRandomQuote);
    }
});

//  Рандомные интересные факты для страницы "О романе" 
const factsList = [
    "Роман создавался 15 лет: первые книги были написаны в период с 1925 по 1932 год, а финальный том Шолохов дописал в 1940 году.",
    "Первоначально роман назывался «Донщина» и начинался событиями после Корниловского мятежа.",
    "В романе около 883 персонажей, причём примерно 250 из них — подлинные исторические лица.",
    "Роман четыре раза экранизировали.",
    "По нынешним меркам, объем романа — около 800 страниц формата А4, четырнадцатым кеглем и межстрочным интервалом 1,5.",
    "Изначально автору платили по сто рублей за один авторский лист, но в процессе написания популярность истории повышалась.",
    "Одним из главных обвинителей в плагиате был известный диссидент Александр Солженицын, автор небезызвестного романа «В круге первом».",
    "Шолохов стал третьим советским писателем, получившим Нобелевскую премию по литературе. Первым был Бунин в 1933, а вторым — Пастернак в 1958 году.",
    "Последней на данный момент экранизацией, приуроченной к 110‑летию Михаила Шолохова, стал драматический телесериал Сергея Урсуляка."
];

function getRandomFact() {
    const randomIndex = Math.floor(Math.random() * factsList.length);
    return factsList[randomIndex];
}

function updateRandomFact() {
    const factElement = document.getElementById('randomFact');
    if (factElement) {
        // Сохраняем значок и жирное "Интересный факт:", меняем только текст факта
        factElement.innerHTML = `✨ <strong>Интересный факт:</strong> ${getRandomFact()}`;
    }
}


document.addEventListener('DOMContentLoaded', () => {

    updateRandomFact();
    

    const newFactBtn = document.getElementById('newFactBtn');
    if (newFactBtn) {
        newFactBtn.addEventListener('click', updateRandomFact);
    }
});