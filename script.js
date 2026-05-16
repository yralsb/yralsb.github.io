document.addEventListener('DOMContentLoaded', function() {
    // ========== ПРОСТАЯ АНИМАЦИЯ ПЕЧАТИ ==========
    const typingLine = document.getElementById('typingLine');
    if (typingLine) {
        const fullText = 'MAX-БОТОВ';
        let index = 0;
        typingLine.innerHTML = '';
        
        function typeNextChar() {
            if (index < fullText.length) {
                typingLine.innerHTML = fullText.substring(0, index + 1) + '<span class="cursor">|</span>';
                index++;
                setTimeout(typeNextChar, 100);
            } else {
                typingLine.innerHTML = fullText + '<span class="cursor">|</span>';
            }
        }
        typeNextChar();
    }

    // ========== MOBILE MENU ==========
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenuBtn = document.querySelector('.mobile-menu__close');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
        
        if (closeMenuBtn) {
            closeMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        }
        
        document.querySelectorAll('.mobile-nav__link, .mobile-signup').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }

    // ========== ИНТЕРАКТИВНЫЙ ЧАТ БОТ ==========
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendMessageBtn');
    const botChat = document.getElementById('botChat');
    
    const botResponses = {
        'привет': 'Привет! Я MAX-бот с RAG-системой. Могу отвечать на вопросы по документам колледжа и помогать с учёбой!',
        'расписание': '📅 Расписание на завтра:\n09:00 — Программирование (ауд. 210)\n11:00 — Математика (ауд. 105)\n13:00 — Физкультура (спортзал)',
        'документ': 'Я могу искать информацию по документам колледжа. Какой документ вас интересует?',
        'помощь': '📌 Доступные команды:\n/start — начать диалог\n/help — эта справка\n/schedule — расписание\n/rag — поиск по документам\n/about — о кружке',
        'кружок': 'AI-Конструктор — 34 занятия по созданию MAX-бота с RAG и нейросетями. Полностью бесплатно!',
        'записаться': 'Свяжитесь с преподавателем: alenakuper1990@gmail.com',
        'как дела': 'У меня всё отлично! Готов отвечать на ваши вопросы по документам колледжа!',
        'кто ты': 'Я AI-помощник кружка AI-Конструктор. Работаю на базе YandexGPT с RAG-системой.',
        'rag': 'RAG (Retrieval-Augmented Generation) — технология, которая позволяет боту искать информацию в ваших документах и отвечать строго по ним, без галлюцинаций!',
        'по умолчанию': '🔍 Поиск в документах... (RAG). Если хотите записаться на кружок, напишите "записаться". Для справки — "помощь"'
    };
    
    function getBotResponse(message) {
        const lowerMsg = message.toLowerCase();
        for (const [key, response] of Object.entries(botResponses)) {
            if (lowerMsg.includes(key)) {
                return response;
            }
        }
        return botResponses['по умолчанию'];
    }
    
    function addUserMessage(text) {
        const userMsgDiv = document.createElement('div');
        userMsgDiv.className = 'message message--user';
        userMsgDiv.innerHTML = `<i class="fas fa-user"></i><span class="message__text">${escapeHtml(text)}</span>`;
        botChat.appendChild(userMsgDiv);
        botChat.scrollTop = botChat.scrollHeight;
    }
    
    function addBotMessage(text) {
        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'message message--bot';
        botMsgDiv.innerHTML = `<i class="fas fa-robot"></i><span class="message__text">${escapeHtml(text)}</span>`;
        botChat.appendChild(botMsgDiv);
        botChat.scrollTop = botChat.scrollHeight;
    }
    
    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message message--bot message--typing';
        typingDiv.id = 'tempTyping';
        typingDiv.innerHTML = `<i class="fas fa-robot"></i><span class="message__text">Ищу в документах (RAG)<span class="dot-animation">.</span></span>`;
        botChat.appendChild(typingDiv);
        botChat.scrollTop = botChat.scrollHeight;
    }
    
    function hideTyping() {
        const typing = document.getElementById('tempTyping');
        if (typing) typing.remove();
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addUserMessage(message);
        chatInput.value = '';
        showTyping();
        
        setTimeout(() => {
            hideTyping();
            const response = getBotResponse(message);
            addBotMessage(response);
        }, 800);
    }
    
    if (sendBtn && chatInput) {
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // ========== ПЛАН С РАЗВОРАЧИВАЮЩИМИСЯ УРОКАМИ (НОВЫЕ ДАННЫЕ ПО ПРОГРАММЕ) ==========
    const planData = {
        1: {
            title: 'Модуль 0-1: Погружение в ИИ + Промпт-инжиниринг + Мультимодальные сети',
            lessons: [
                { num: 'Занятие №1', title: 'Как разговаривать с нейросетью. Техника безопасности', type: 'Лекция + игра', description: 'Определение ИИ, разница между ML и GenAI. Понятие «галлюцинации» LLM. Правила безопасности. Инструктаж по GitHub.', practice: 'Игра «Угадай автора» (человек/нейросеть). Создание аккаунта GitHub.', artifact: 'Файл my_digital_profile.txt в репозитории' },
                { num: 'Занятие №2', title: 'Промпт-инжиниринг. Методики RISEN и RTF', type: 'Практикум + соревнование', description: 'Структура эффективного промпта. Методики RISEN (Role, Input, Steps, End, Constraints) и RTF (Role, Task, Format).', practice: '«Промпт-баттл»: за 10 минут создать промпт для объяснения темы в стиле рэп-баттла.', artifact: 'prompt_passport.md (5 промптов для учёбы)' },
                { num: 'Занятие №3', title: 'Текстовые нейросети. Ваш личный ассистент', type: 'Лекция + лабораторная', description: 'Обзор LLM: ChatGPT, DeepSeek, YandexGPT, GigaChat.', practice: 'Взять сырой текст лекции и сделать структурированный конспект с помощью LLM.', artifact: 'lecture_summary.md — конспект, созданный ИИ' },
                { num: 'Занятие №4', title: 'Генерация изображений. От логотипа до мема', type: 'Воркшоп', description: 'Midjourney, Кандинский 3.0, Шедеврум, DALL-E 3.', practice: 'Создать логотип и аватарку для своего будущего MAX-бота.', artifact: 'logo.png и avatar.png' },
                { num: 'Занятие №5', title: 'Аудио и музыка от нейросетей', type: 'Лабораторная', description: 'Suno, Udio, ElevenLabs.', practice: 'Создать 30-секундный аудиоджингл для кружка.', artifact: 'jingle.mp3' },
                { num: 'Занятие №6', title: 'Компьютерное зрение. Научите нейросеть читать', type: 'Кодинг + эксперимент', description: 'OpenCV и Tesseract OCR.', practice: 'Сфотографировать расписание и распознать текст скриптом Python.', artifact: 'ocr_reader.py + schedule_text.txt' },
                { num: 'Занятие №7', title: 'Работа с таблицами. Excel + ИИ', type: 'Лабораторная', description: 'Pandas. AI-ассистент для анализа данных.', practice: 'Сгенерировать код для построения гистограммы успеваемости.', artifact: 'grades_chart.png + analysis.py' },
                { num: 'Занятие №8', title: 'Этика и безопасность. Красные линии ИИ', type: 'Дискуссия + кейсы', description: 'Джейлбрейк, предвзятость (bias), конфиденциальность данных.', practice: 'Разбор 3 кейсов в группах.', artifact: 'ai_safety_rules.pdf — памятка "10 правил безопасного ИИ"' }
            ]
        },
        2: {
            title: 'Модуль 2: Основы программирования на Python',
            lessons: [
                { num: 'Занятие №9', title: 'Python с нуля для ботов. Переменные, условия', type: 'Кодинг', description: 'Установка Python, VS Code, pip. Переменные, типы данных, условный оператор.', practice: 'Написать скрипт «Анкета бота».', artifact: 'quiz_bot.py' },
                { num: 'Занятие №10', title: 'Циклы, списки и функции', type: 'Кодинг', description: 'Циклы for и while, списки, функции.', practice: 'Написать функцию greet(name) и вызвать в цикле.', artifact: 'loops_functions.py' },
                { num: 'Занятие №11', title: 'Работа с API. Как бот вызывает нейросеть', type: 'Кодинг + лекция', description: 'Что такое API. Методы GET/POST. JSON. API-ключ YandexGPT.', practice: 'Написать скрипт для отправки текста в YandexGPT API.', artifact: 'yandexgpt_test.py' },
                { num: 'Занятие №12', title: 'Промежуточный чекпоинт. Отладка и портфолио', type: 'Защита мини-проекта', description: 'Как читать ошибки (traceback). Логирование.', practice: 'Оформить README.md и сделать Pull Request.', artifact: 'Pull Request на GitHub' }
            ]
        },
        3: {
            title: 'Модуль 3: Создание MAX-бота. Интеграция LLM и RAG',
            lessons: [
                { num: 'Занятие №13', title: 'Первый MAX-бот. Регистрация и Эхо', type: 'Кодинг', description: 'Регистрация бота у MasterBot в MAX. Библиотека maxibot.', practice: 'Создать бота «Эхо» с командой /about.', artifact: 'echo_bot.py + ссылка на бота' },
                { num: 'Занятие №14', title: 'Подключаем ИИ-мозг. Бот перестаёт быть глупым', type: 'Кодинг', description: 'Интеграция YandexGPT/GigaChat в бота.', practice: 'Любой текст пользователя отправляется в LLM.', artifact: 'smart_bot.py' },
                { num: 'Занятие №15', title: 'Память для бота. Диалог не с чистого листа', type: 'Кодинг', description: 'Контекстное окно. Хранение истории в словаре.', practice: 'Добавить память на сессию.', artifact: 'memory_bot.py' },
                { num: 'Занятие №16', title: 'Кнопки и клавиатуры. Удобный интерфейс', type: 'Кодинг', description: 'Inline-кнопки, Reply-клавиатура.', practice: 'Добавить главное меню из 3 кнопок.', artifact: 'menu_bot.py' },
                { num: 'Занятие №17', title: 'RAG-системы. Часть 1. Векторные базы данных', type: 'Кодинг + лекция', description: 'Эмбеддинги, семантический поиск, ChromaDB.', practice: 'Загрузить текстовые файлы, создать эмбеддинги.', artifact: 'rag_search.py' },
                { num: 'Занятие №18', title: 'RAG-системы. Часть 2. Умный бот по документам', type: 'Кодинг', description: 'Интеграция RAG в MAX-бота. Разбивка PDF.', practice: 'Создать бота, отвечающего только по документам колледжа.', artifact: 'rag_bot.py' },
                { num: 'Занятие №19', title: 'Агенты и инструменты. Бот, который ходит в интернет', type: 'Кодинг', description: 'AI-агенты. Паттерн ReAct. Парсинг веб-страниц.', practice: 'Бот, который парсит погоду по запросу.', artifact: 'agent_bot.py' },
                { num: 'Занятие №20', title: 'Тестирование и отладка. Чтобы бот не падал', type: 'Практикум', description: 'try-except, логирование (loguru).', practice: 'Добавить обработку ошибок в бота.', artifact: 'safe_bot.py' }
            ]
        },
        4: {
            title: 'Модуль 4-5: Проектная деятельность + Demo Day',
            lessons: [
                { num: 'Занятие №21', title: 'Дизайн-мышление. Как найти проблему для бота', type: 'Воркшоп + интервью', description: 'Этапы дизайн-мышления. Как брать интервью.', practice: 'Интервью у 3 сокурсников.', artifact: 'problems_list.md' },
                { num: 'Занятие №22', title: 'Выбор идеи и MVP', type: 'Мозговой штурм', description: 'Что такое MVP. Критерии хорошего проекта.', practice: 'Выбрать проблему и сформулировать команды для бота.', artifact: 'idea_card.md' },
                { num: 'Занятие №23', title: 'Распределение ролей и Git-дисциплина', type: 'Организационный', description: 'Роли в команде. Ветвление, Pull Request, Code Review.', practice: 'Создать репозиторий и Trello.', artifact: 'Репозиторий проекта на GitHub' },
                { num: 'Занятие №24', title: 'Проектирование базы знаний для RAG-ботов', type: 'Лабораторная', description: 'Сбор данных, очистка, разбивка на токены.', practice: 'Собрать документы в папку /data и запустить векторизацию.', artifact: 'Векторная БД Chroma' },
                { num: 'Занятие №25-26', title: 'Интенсивная разработка MVP (Хакерский забег)', type: 'Хакерский забег', description: '2 дня непрерывной разработки с tech lead.', practice: 'Реализовать базовый функционал: 3 команды, RAG, кнопки.', artifact: 'Альфа и бета-версия MAX-бота' },
                { num: 'Занятие №27', title: 'Пользовательское тестирование. Сбор фидбека', type: 'Тестирование', description: 'Юзабилити-тестирование. Методика «думай вслух».', practice: 'Дать бота реальным пользователям.', artifact: 'test_report.md' },
                { num: 'Занятие №28', title: 'Анализ фидбека и приоритизация доработок', type: 'Аналитика', description: 'Матрица приоритетов.', practice: 'Исправить топ-3 бага.', artifact: 'fix_plan.md' },
                { num: 'Занятие №29', title: 'Предзащита. Жёсткий разбор от преподавателя', type: 'Репетиция', description: 'Критерии оценки проекта.', practice: 'Показать бота, получить список доработок.', artifact: 'final_checklist.md' },
                { num: 'Занятие №30', title: 'Резерв. Доработка проектов под ключ', type: 'Самостоятельная работа', description: 'Индивидуальные консультации.', practice: 'Финализировать код, подготовить презентацию.', artifact: 'Финальная версия MAX-бота' },
                { num: 'Занятие №31', title: 'Оформление портфолио. Как продать свой проект', type: 'Мастерская', description: 'Структура README.md. Создание скринкаста (OBS Studio).', practice: 'Оформить репозиторий, загрузить скринкаст.', artifact: 'README + скринкаст' },
                { num: 'Занятие №32', title: 'Репетиция презентации', type: 'Тренинг', description: 'Как говорить перед аудиторией. Регламент 3+2 минуты.', practice: 'Выступление перед группой.', artifact: 'presentation_feedback.md' },
                { num: 'Занятие №33', title: 'Финальная репетиция с техническим прогоном', type: 'Техническая репетиция', description: 'Проверка API, резервный план.', practice: 'Полный прогон защиты.', artifact: 'Рабочие ссылки' },
                { num: 'Занятие №34', title: 'DEMO DAY "AI BATTLE". Итоговая аттестация', type: 'Публичная защита', description: 'Жюри: зав. отделением, IT-работодатель.', practice: '3 минуты демо + 2 минуты вопросы.', artifact: 'Сертификат + ссылка на бота' }
            ]
        }
    };

    function renderPlan(moduleId) {
        const planContent = document.getElementById('planContent');
        if (!planContent) return;
        
        const data = planData[moduleId];
        if (!data) return;
        
        let lessonsHtml = '';
        for (let i = 0; i < data.lessons.length; i++) {
            const lesson = data.lessons[i];
            lessonsHtml += `
                <div class="plan-lesson">
                    <div class="plan-lesson__header">
                        <div class="plan-lesson__num">
                            <i class="fas fa-calendar-alt"></i> ${lesson.num}
                        </div>
                        <div class="plan-lesson__title">${lesson.title}</div>
                        <div class="plan-lesson__type">
                            <span class="lesson-type-badge">${lesson.type}</span>
                        </div>
                        <button class="plan-lesson__toggle">
                            <i class="fas fa-chevron-down"></i>
                        </button>
                    </div>
                    <div class="plan-lesson__content">
                        <div class="lesson-detail">
                            <div class="lesson-detail__icon">
                                <i class="fas fa-book-open"></i>
                            </div>
                            <div class="lesson-detail__text">
                                <strong>Описание:</strong> ${lesson.description}
                            </div>
                        </div>
                        <div class="lesson-detail">
                            <div class="lesson-detail__icon">
                                <i class="fas fa-code"></i>
                            </div>
                            <div class="lesson-detail__text">
                                <strong>Практическая часть:</strong> ${lesson.practice}
                            </div>
                        </div>
                        <div class="lesson-detail">
                            <div class="lesson-detail__icon">
                                <i class="fas fa-star"></i>
                            </div>
                            <div class="lesson-detail__text">
                                <strong>Артефакт занятия:</strong> ${lesson.artifact}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        planContent.innerHTML = `
            <div class="plan-module">
                <h3><i class="fas fa-cube"></i> ${data.title}</h3>
                <div class="plan-lessons">${lessonsHtml}</div>
            </div>
        `;
        
        // Добавляем обработчики для раскрытия
        document.querySelectorAll('.plan-lesson').forEach(lesson => {
            const header = lesson.querySelector('.plan-lesson__header');
            const toggleBtn = lesson.querySelector('.plan-lesson__toggle');
            const content = lesson.querySelector('.plan-lesson__content');
            
            function toggleLesson() {
                lesson.classList.toggle('active');
                if (lesson.classList.contains('active')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = '0';
                }
            }
            
            if (header) header.addEventListener('click', toggleLesson);
            if (toggleBtn) {
                toggleBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleLesson();
                });
            }
        });
    }

    // Инициализация табов плана
    const planTabs = document.querySelectorAll('.plan__tab');
    if (planTabs.length > 0) {
        planTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                planTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                const module = parseInt(this.getAttribute('data-module'));
                renderPlan(module);
            });
        });
        renderPlan(1);
    }

    // ========== FAQ АККОРДЕОН ==========
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const icon = question.querySelector('.faq-icon i');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
                if (icon) {
                    if (item.classList.contains('active')) {
                        icon.className = 'fas fa-minus';
                    } else {
                        icon.className = 'fas fa-plus';
                    }
                }
            });
        }
    });

    // ========== ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ ==========
    const fadeElements = document.querySelectorAll('.card, .case-card, .trend-card, .faq-item, .contacts__card, .about__content');
    
    function checkFadeIn() {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 100) {
                el.classList.add('fade-in', 'revealed');
            } else {
                if (!el.classList.contains('fade-in')) {
                    el.classList.add('fade-in');
                }
            }
        });
    }
    
    window.addEventListener('scroll', checkFadeIn);
    checkFadeIn();

    // ========== АНИМИРОВАННЫЙ КОД НА ФОНЕ ==========
    const codeBg = document.getElementById('codeBg');
    if (codeBg) {
        const codeSnippets = [
            'def create_max_bot():', 'import maxibot', 'rag.retrieve(query)',
            'response = yandexgpt.generate()', 'class RAGBot:', 'bot.start_polling()',
            'embeddings = Chroma()', 'from langchain import RAG'
        ];
        
        setInterval(() => {
            const randomSnippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
            const span = document.createElement('span');
            span.textContent = randomSnippet;
            span.style.position = 'absolute';
            span.style.left = Math.random() * 100 + '%';
            span.style.top = '-20px';
            span.style.fontFamily = 'var(--font-mono)';
            span.style.fontSize = '0.7rem';
            span.style.color = 'rgba(0, 210, 255, 0.15)';
            span.style.whiteSpace = 'nowrap';
            span.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            codeBg.appendChild(span);
            
            setTimeout(() => {
                if (span && span.remove) span.remove();
            }, 5000);
        }, 800);
    }

    // Стили для анимации фона
    if (!document.querySelector('#fall-animation-style')) {
        const style = document.createElement('style');
        style.id = 'fall-animation-style';
        style.textContent = `
            @keyframes fall {
                0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // ========== ПЛАВНЫЙ СКРОЛЛ ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ========== КНОПКИ HERO ==========
    const moreBtn = document.getElementById('moreBtn');
    const programBtn = document.getElementById('programBtn');
    
    if (moreBtn) {
        moreBtn.addEventListener('click', () => {
            document.querySelector('#goals')?.scrollIntoView({ behavior: 'smooth' });
        });
    }
    if (programBtn) {
        programBtn.addEventListener('click', () => {
            document.querySelector('#plan')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ========== МОДАЛЬНОЕ ОКНО ==========
    const modal = document.getElementById('signupModal');
    const signupBtnsModal = document.querySelectorAll('#signupBtn, .mobile-signup');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOverlay = document.querySelector('.modal__overlay');
    const modalCopyBtn = document.getElementById('modalCopyBtn');

    function openModal() {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (signupBtnsModal.length > 0 && modal) {
        signupBtnsModal.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal();
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    if (modalCopyBtn) {
        modalCopyBtn.addEventListener('click', async () => {
            const email = 'alenakuper1990@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                const toast = document.createElement('div');
                toast.className = 'copy-toast';
                toast.innerHTML = '<i class="fas fa-check"></i> Email скопирован!';
                document.body.appendChild(toast);
                setTimeout(() => toast.classList.add('show'), 10);
                setTimeout(() => {
                    toast.classList.remove('show');
                    setTimeout(() => toast.remove(), 300);
                }, 2000);
            } catch (err) {
                alert('Не удалось скопировать. Email: ' + email);
            }
        });
    }
    
    console.log('Сайт загружен! Максимальное соответствие программе AI-Конструктор');
});