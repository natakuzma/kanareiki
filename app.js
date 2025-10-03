// Данные о месяцах и рекомендациях по кормлению
const feedingData = {
  "январь": {
    "период": "Период покоя и отдыха",
    "основной_рацион": {
      "зерносмесь": "50% канареечное семя + 50% смесь проса (красное, желтое, белое). Дневная норма: 1 ч.л.",
      "частота": "1 раз в день, утром",
      "дополнительно": "Кондиционные семена (рапс, лен) - в ограниченном количестве"
    },
    "мягкий_корм": {
      "яичная_смесь": "1 раз в неделю - яйцо + натертые сухари + морковь",
      "зелень": "Брокколи, савойская капуста - 2 раза в неделю",
      "фрукты": "Яблоко - 1 раз в неделю"
    },
    "витамины": "Мультивитамины в воду 1 раз в неделю, кальций 1 раз в неделю",
    "питье": "Свежая вода ежедневно, купание 1 раз в неделю",
    "для_птенцов": "Размоченное канареечное семя, яичная смесь через день",
    "для_молодых": "Основной рацион + дополнительные витамины",
    "для_взрослых": "Стандартный зимний рацион с упором на поддержание веса",
    "для_пожилых": "Размягченные семена, больше витаминов, контроль веса"
  },
  "февраль": {
    "период": "Подготовка к размножению",
    "основной_рацион": {
      "зерносмесь": "40% канареечное семя + 60% смесь проса. Дневная норма: 1-1.5 ч.л.",
      "частота": "1 раз в день",
      "дополнительно": "Начинаем добавлять кондиционные семена"
    },
    "мягкий_корм": {
      "яичная_смесь": "2 раза в неделю - усиленный состав с витаминами",
      "зелень": "Брокколи, шпинат, половинки мандаринов - 3 раза в неделю",
      "фрукты": "Яблоко, морковь - через день"
    },
    "витамины": "Кальций 2 раза в неделю, витамин E для размножения",
    "питье": "Свежая вода, купание 2 раза в неделю",
    "для_птенцов": "Мягкая пища, размоченные семена ежедневно",
    "для_молодых": "Рацион как для взрослых + больше кальция",
    "для_взрослых": "Переход на предбрачный рацион",
    "для_пожилых": "Менее калорийный корм, больше витаминов"
  },
  "март": {
    "период": "Начало гнездового сезона",
    "основной_рацион": {
      "зерносмесь": "30% канареечное семя + 70% разнообразные семена. Норма: 1.5 ч.л.",
      "частота": "1 раз в день",
      "дополнительно": "Кондиционные семена ежедневно небольшими порциями"
    },
    "мягкий_корм": {
      "яичная_смесь": "Через день - обогащенная кальцием и витаминами",
      "зелень": "Одуванчик, крапива, мокрица - 3 раза в неделю",
      "фрукты": "Морковь, яблоко ежедневно маленькими порциями"
    },
    "витамины": "Кальций несколько раз в неделю, витамин E ежедневно",
    "питье": "Свежая вода, купание 2 раза в неделю",
    "для_птенцов": "Размоченный корм, яичная смесь ежедневно",
    "для_молодых": "Полноценный рацион с акцентом на развитие",
    "для_взрослых": "Гнездовой рацион с повышенным содержанием белка",
    "для_пожилых": "Поддерживающий рацион, контроль активности"
  },
  "апрель": {
    "период": "Активное размножение и высиживание",
    "основной_рацион": {
      "зерносмесь": "25% канареечное семя + 75% разнообразная смесь. Норма: 1.5-2 ч.л.",
      "частота": "1 раз в день + подкормки",
      "дополнительно": "Пророщенное зерно, замоченное канареечное семя"
    },
    "мягкий_корм": {
      "яичная_смесь": "Ежедневно для гнездящихся пар, 2 раза в день при выкармливании",
      "зелень": "Свежая зелень ежедневно - одуванчик, подорожник, мокрица",
      "фрукты": "Морковь, яблоко, груша ежедневно"
    },
    "витамины": "Кальций постоянно в доступе, витамины группы B",
    "питье": "Свежая вода, купание за 4 дня до вылупления птенцов",
    "для_птенцов": "Яичная смесь 3 раза в день, размоченное зерно с 5 дня",
    "для_молодых": "Усиленное питание для роста",
    "для_взрослых": "Максимально разнообразный рацион",
    "для_пожилых": "Легкоусвояемая пища, контроль за состоянием"
  },
  "май": {
    "период": "Выкармливание птенцов первого выводка",
    "основной_рацион": {
      "зерносмесь": "20% канареечное семя + 80% смесь + пророщенное зерно",
      "частота": "Постоянный доступ к корму",
      "дополнительно": "Замоченное зерно, кондиционная смесь"
    },
    "мягкий_корм": {
      "яичная_смесь": "2-3 раза в день для выкармливающих пар",
      "зелень": "Ежедневно свежая зелень - все доступные виды",
      "фрукты": "Разнообразные фрукты и овощи ежедневно"
    },
    "витамины": "Все витамины в повышенных дозах",
    "питье": "Свежая вода несколько раз в день",
    "для_птенцов": "Интенсивное кормление яичной смесью до отсадки",
    "для_молодых": "Переход на взрослый рацион",
    "для_взрослых": "Пиковые потребности в питании",
    "для_пожилых": "Поддерживающий усиленный рацион"
  },
  "июнь": {
    "период": "Второй выводок и отсадка птенцов",
    "основной_рацион": {
      "зерносмесь": "Полноценная смесь с высоким содержанием белка",
      "частота": "Постоянный доступ",
      "дополнительно": "Максимальное разнообразие семян"
    },
    "мягкий_корм": {
      "яичная_смесь": "2-3 раза в день, обогащенная всеми добавками",
      "зелень": "Все виды свежей зелени постоянно",
      "фрукты": "Сезонные фрукты и ягоды"
    },
    "витамины": "Полный комплекс витаминов и минералов",
    "питье": "Чистая вода, частая смена",
    "для_птенцов": "Отсадка в 18-21 день, адаптационный рацион",
    "для_молодых": "Кондиционная смесь для роста",
    "для_взрослых": "Продолжение интенсивного кормления",
    "для_пожилых": "Контроль состояния, легкая пища"
  },
  "июль": {
    "период": "Завершение размножения и начало линьки",
    "основной_рацион": {
      "зерносмесь": "Постепенный переход к менее жирным смесям",
      "частота": "1 раз в день",
      "дополнительно": "Уменьшение кондиционных семян"
    },
    "мягкий_корм": {
      "яичная_смесь": "1 раз в день, затем через день",
      "зелень": "Продолжаем давать свежую зелень",
      "фрукты": "Летние фрукты и ягоды"
    },
    "витамины": "Витамины для линьки, особенно группы B",
    "питье": "Обильное питье, ежедневные купания",
    "для_птенцов": "Самостоятельное питание основным кормом",
    "для_молодых": "Подготовка к первой линьке",
    "для_взрослых": "Поддержка во время линьки",
    "для_пожилых": "Специальный рацион для линьки"
  },
  "август": {
    "период": "Активная линька",
    "основной_рацион": {
      "зерносмесь": "50% канареечное семя + 50% просо, упор на легкость",
      "частота": "1 раз в день",
      "дополнительно": "Семена с высоким содержанием серы"
    },
    "мягкий_корм": {
      "яичная_смесь": "2-3 раза в неделю для поддержки роста перьев",
      "зелень": "Крапива, одуванчик - источник минералов",
      "фрукты": "Сезонные фрукты умеренно"
    },
    "витамины": "Комплекс витаминов для линьки, особенно биотин",
    "питье": "Много свежей воды, купание для увлажнения кожи",
    "для_птенцов": "Первая линька - усиленное питание",
    "для_молодых": "Рацион для формирования взрослого оперения",
    "для_взрослых": "Специализированный рацион для линьки",
    "для_пожилых": "Поддержка организма во время стресса"
  },
  "сентябрь": {
    "период": "Завершение линьки",
    "основной_рацион": {
      "зерносмесь": "Обычная смесь, постепенная нормализация",
      "частота": "1 раз в день",
      "дополнительно": "Уменьшение специальных добавок"
    },
    "мягкий_корм": {
      "яичная_смесь": "1 раз в неделю",
      "зелень": "Семена сорных трав - одуванчик, подорожник",
      "фрукты": "Осенние фрукты - яблоки, груши"
    },
    "витамины": "Мультивитамины 1-2 раза в неделю",
    "питье": "Обычный режим поения",
    "для_птенцов": "Переход к взрослому рациону",
    "для_молодых": "Стабилизация питания",
    "для_взрослых": "Восстановление после линьки",
    "для_пожилых": "Поддерживающий рацион"
  },
  "октябрь": {
    "период": "Подготовка к зиме",
    "основной_рацион": {
      "зерносмесь": "55% канареечное семя + 45% просо и овес",
      "частота": "1 раз в день",
      "дополнительно": "Постепенное увеличение жирных семян"
    },
    "мягкий_корм": {
      "яичная_смесь": "1 раз в неделю",
      "зелень": "Последняя свежая зелень сезона",
      "фрукты": "Яблоки, морковь для витаминов"
    },
    "витамины": "Подготовка к зиме - витамин C, A",
    "питье": "Чистая вода, купание 1-2 раза в неделю",
    "для_птенцов": "Взрослый рацион",
    "для_молодых": "Полноценное питание для развития",
    "для_взрослых": "Переход к зимнему рациону",
    "для_пожилых": "Усиленная подготовка к холодному сезону"
  },
  "ноябрь": {
    "период": "Переход к зимнему режиму",
    "основной_рацион": {
      "зерносмесь": "60% канареечное семя + 40% жирные семена",
      "частота": "1 раз в день",
      "дополнительно": "Конопляное семя, подсолнечник в ограниченном количестве"
    },
    "мягкий_корм": {
      "яичная_смесь": "1-2 раза в неделю",
      "зелень": "Сушеная зелень, пророщенные семена",
      "фрукты": "Яблоки, морковь - основные источники витаминов"
    },
    "витамины": "Регулярные витамины, кальций",
    "питье": "Комнатной температуры вода",
    "для_птенцов": "Адаптация к взрослому зимнему рациону",
    "для_молодых": "Полноценное питание",
    "для_взрослых": "Зимний режим питания",
    "для_пожилых": "Контроль веса, качественное питание"
  },
  "декабрь": {
    "период": "Зимний покой",
    "основной_рацион": {
      "зерносмесь": "50% канареечное семя + 50% смесь с жирными семенами",
      "частота": "1 раз в день",
      "дополнительно": "Высококалорийные семена для поддержания тепла"
    },
    "мягкий_корм": {
      "яичная_смесь": "1-2 раза в неделю",
      "зелень": "Минимально - сушеные травы",
      "фрукты": "Яблоки, морковь 1-2 раза в неделю"
    },
    "витамины": "Поддерживающие дозы всех витаминов",
    "питье": "Теплая вода, купание 1 раз в неделю",
    "для_птенцов": "Зимний рацион с добавками для роста",
    "для_молодых": "Полноценное питание",
    "для_взрослых": "Поддерживающий зимний рацион",
    "для_пожилых": "Особое внимание к качеству корма и витаминам"
  }
};

// Обновлённые данные о зерновых смесях (исправлено название "нуг")
const seedMixtures = {
  "период_отдыха": {
    "название": "Период отдыха (осень-зима)",
    "состав": {
      "Канареечное семя": {"процент": 65, "назначение": "Основа рациона, источник крахмала и белка", "изменено": true},
      "Рапс": {"процент": 12, "назначение": "Ненасыщенные жирные кислоты и энергия", "изменено": true},
      "Нуг": {"процент": 8, "назначение": "Жирные кислоты для энергии", "изменено": true},
      "Очищенный овёс": {"процент": 6, "назначение": "Легкоусвояемая энергия и поддержка ЖКТ", "новый": true},
      "Лен": {"процент": 5, "назначение": "Омега-3 жирные кислоты"},
      "Пшено белое": {"процент": 4, "назначение": "Легко переваримые углеводы"}
    },
    "рецепт_100г": {
      "Канареечное семя": 65.0,
      "Рапс": 12.0,
      "Нуг": 8.0,
      "Очищенный овёс": 6.0,
      "Лен": 5.0,
      "Пшено белое": 4.0
    },
    "рецепт_1кг": {
      "Канареечное семя": 650,
      "Рапс": 120,
      "Нуг": 80,
      "Очищенный овёс": 60,
      "Лен": 50,
      "Пшено белое": 40
    },
    "питательность": {
      "белок": "13-15%",
      "жиры": "9-11%",
      "углеводы": "52-54%",
      "кальций": "3200-3700 мг/кг",
      "витамин_a": "4200-5300 МЕ/кг",
      "витамин_d3": "850-1100 МЕ/кг"
    }
  },
  "подготовка_размножение": {
    "название": "Период подготовки к размножению (поздняя зима — начало весны)",
    "состав": {
      "Канареечное семя": {"процент": 65, "назначение": "Стабильная основа рациона", "изменено": true},
      "Рапс": {"процент": 14, "назначение": "Увеличенная доля ненасыщенных жирных кислот", "изменено": true},
      "Нуг": {"процент": 9, "назначение": "Энергия для подготовки к размножению", "изменено": true},
      "Очищенный овёс": {"процент": 6, "назначение": "Поддержка пищеварения", "новый": true},
      "Лен": {"процент": 4, "назначение": "Омега-3 для репродуктивного здоровья"},
      "Пшено": {"процент": 2, "назначение": "Дополнительные углеводы"}
    },
    "рецепт_100г": {
      "Канареечное семя": 65.0,
      "Рапс": 14.0,
      "Нуг": 9.0,
      "Очищенный овёс": 6.0,
      "Лен": 4.0,
      "Пшено": 2.0
    },
    "рецепт_1кг": {
      "Канареечное семя": 650,
      "Рапс": 140,
      "Нуг": 90,
      "Очищенный овёс": 60,
      "Лен": 40,
      "Пшено": 20
    },
    "питательность": {
      "белок": "15-17%",
      "жиры": "11-13%",
      "углеводы": "56-58%",
      "кальций": "4700-5200 мг/кг",
      "витамин_a": "6200-7300 МЕ/кг",
      "витамин_d3": "1300-1500 МЕ/кг"
    }
  },
  "размножение": {
    "название": "Период размножения и выращивания птенцов (весна-лето)",
    "состав": {
      "Канареечное семя": {"процент": 65, "назначение": "Стабильная основа для выкармливания", "изменено": true},
      "Рапс": {"процент": 16, "назначение": "Максимальная энергетическая поддержка", "изменено": true},
      "Нуг": {"процент": 10, "назначение": "Высокое содержание жиров для птенцов", "изменено": true},
      "Очищенный овёс": {"процент": 5, "назначение": "Легкоусвояемая энергия", "новый": true},
      "Лен": {"процент": 3, "назначение": "Омега-3 для развития птенцов"},
      "Пшено": {"процент": 1, "назначение": "Минимальная доля углеводов"}
    },
    "рецепт_100г": {
      "Канареечное семя": 65.0,
      "Рапс": 16.0,
      "Нуг": 10.0,
      "Очищенный овёс": 5.0,
      "Лен": 3.0,
      "Пшено": 1.0
    },
    "рецепт_1кг": {
      "Канареечное семя": 650,
      "Рапс": 160,
      "Нуг": 100,
      "Очищенный овёс": 50,
      "Лен": 30,
      "Пшено": 10
    },
    "питательность": {
      "белок": "17-19%",
      "жиры": "13-16%",
      "углеводы": "61-63%",
      "кальций": "6200-7300 мг/кг",
      "витамин_a": "8300-9500 МЕ/кг",
      "витамин_d3": "1700-1900 МЕ/кг"
    }
  }
};

// Данные о рецептах яичных смесей
const eggRecipes = {
  "recipe_1": {
    "название": "Классический egg food",
    "назначение": "Универсальный мягкий корм для всех периодов",
    "ингредиенты": {
      "Варёное яйцо (вкрутую, 12-15 минут)": "1 крупное",
      "Измельчённая яичная скорлупа": "1 ч.л.",
      "Панировочные сухари или измельчённое несладкое печенье": "2 ст.л.",
      "Молотые семена подсолнуха": "1 ч.л.",
      "Тертая морковь": "1 ст.л.",
      "Мелко нарезанные яблоко или груша": "1 ст.л."
    },
    "приготовление": [
      "Яйцо сварить вкрутую, остудить, очистить от скорлупы",
      "Скорлупу высушить и измельчить в порошок",
      "Яйцо натереть на мелкой терке или размять вилкой",
      "Добавить все остальные ингредиенты, тщательно перемешать",
      "Консистенция должна быть рассыпчатой, не липкой"
    ],
    "применение": "Давать свежеприготовленным 2-3 раза в день небольшими порциями. Остатки убирать через 4-6 часов.",
    "особенности": "Подходит для ежедневного использования в период размножения"
  },
  "recipe_2": {
    "название": "Протеиновый корм для размножения",
    "назначение": "Высокобелковый корм для периода размножения и выкармливания птенцов",
    "ингредиенты": {
      "Варёные яйца": "2 шт.",
      "Пшеничные отруби": "3 ст.л.",
      "Тертая свежая морковь": "2 ст.л.",
      "Пророщенные семена канареек": "1 ст.л.",
      "Пророщенные семена рапса": "1 ч.л.",
      "Витаминные добавки": "по инструкции"
    },
    "приготовление": [
      "Семена прорастить в течение 24-48 часов",
      "Яйца сварить и измельчить",
      "Морковь натереть на мелкой терке",
      "Все компоненты смешать до однородности",
      "Добавить витамины согласно рекомендациям производителя"
    ],
    "применение": "Использовать в период активного размножения и выкармливания птенцов",
    "особенности": "Может храниться в холодильнике до 3-4 дней. Перед подачей довести до комнатной температуры."
  },
  "recipe_3": {
    "название": "Быстрый универсальный egg food",
    "назначение": "Простой в приготовлении корм для ежедневного использования",
    "ингредиенты": {
      "Варёное яйцо": "1 шт.",
      "Варёный коричневый рис": "1 ст.л.",
      "Просо белое": "1 ч.л.",
      "Измельчённые овсяные хлопья": "1 ст.л.",
      "Тертое яблоко": "1 ст.л.",
      "Тертая морковь": "1 ст.л."
    },
    "приготовление": [
      "Яйцо сварить вкрутую и измельчить",
      "Рис отварить до готовности и остудить",
      "Морковь и яблоко натереть на мелкой терке",
      "Все ингредиенты тщательно перемешать",
      "При необходимости добавить немного воды для нужной консистенции"
    ],
    "применение": "Подходит для всех периодов жизни канареек",
    "особенности": "Быстрый в приготовлении, хорошо усваивается птицами"
  }
};

// Список всех месяцев для автодополнения
const months = Object.keys(feedingData);

// DOM элементы для календаря
const monthInput = document.getElementById('monthInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const backBtn = document.getElementById('backBtn');
const tryAgainBtn = document.getElementById('tryAgainBtn');
const suggestions = document.getElementById('suggestions');

const searchSection = document.getElementById('searchSection');
const resultsSection = document.getElementById('resultsSection');
const errorSection = document.getElementById('errorSection');

// Элементы для отображения результатов календаря
const monthTitle = document.getElementById('monthTitle');
const periodDescription = document.getElementById('periodDescription');
const grainMix = document.getElementById('grainMix');
const frequency = document.getElementById('frequency');
const additional = document.getElementById('additional');
const eggMix = document.getElementById('eggMix');
const greens = document.getElementById('greens');
const fruits = document.getElementById('fruits');
const vitamins = document.getElementById('vitamins');
const water = document.getElementById('water');
const forChicks = document.getElementById('forChicks');
const forYoung = document.getElementById('forYoung');
const forAdult = document.getElementById('forAdult');
const forElderly = document.getElementById('forElderly');

// DOM элементы для табов
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');
const calendarTab = document.getElementById('calendarTab');
const recipesTab = document.getElementById('recipesTab');
const eggRecipesTab = document.getElementById('eggRecipesTab');

// Кнопка скачивания CSV
const downloadCsvBtn = document.getElementById('downloadCsvBtn');

let currentSuggestionIndex = -1;

// Функция переключения табов
function switchTab(tabName) {
    // Обновляем активный таб
    navTabs.forEach(tab => {
        tab.classList.remove('nav-tab--active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('nav-tab--active');
        }
    });

    // Показываем соответствующий контент
    tabContents.forEach(content => {
        content.classList.remove('tab-content--active');
    });
    
    if (tabName === 'calendar') {
        calendarTab.classList.add('tab-content--active');
        monthInput.focus();
    } else if (tabName === 'recipes') {
        recipesTab.classList.add('tab-content--active');
        initializeRecipes();
    } else if (tabName === 'egg-recipes') {
        eggRecipesTab.classList.add('tab-content--active');
        initializeEggRecipes();
    }
}

// Функция инициализации рецептов зерновых смесей
function initializeRecipes() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    recipeCards.forEach(card => {
        const recipeType = card.dataset.recipe;
        const recipeData = seedMixtures[recipeType];
        
        if (recipeData) {
            updateRecipeDisplay(card, recipeData, '100g');
        }
    });
}

// Функция инициализации рецептов яичных смесей
function initializeEggRecipes() {
    const eggRecipeCards = document.querySelectorAll('.egg-recipe-card');
    
    eggRecipeCards.forEach(card => {
        const recipeType = card.dataset.eggRecipe;
        const recipeData = eggRecipes[recipeType];
        
        if (recipeData) {
            updateEggRecipeDisplay(card, recipeData);
        }
    });
}

// Функция обновления отображения яичного рецепта
function updateEggRecipeDisplay(card, recipeData) {
    const ingredientsList = card.querySelector('.ingredients-list');
    const preparationSteps = card.querySelector('.preparation-steps');
    const usageText = card.querySelector('.usage-text');
    const featuresText = card.querySelector('.features-text');
    
    // Очищаем контейнеры
    ingredientsList.innerHTML = '';
    preparationSteps.innerHTML = '';
    
    // Заполняем ингредиенты
    Object.entries(recipeData.ингредиенты).forEach(([ingredient, amount]) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="ingredient-name">${ingredient}</span>
            <span class="ingredient-amount">${amount}</span>
        `;
        ingredientsList.appendChild(li);
    });
    
    // Заполняем шаги приготовления
    recipeData.приготовление.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        preparationSteps.appendChild(li);
    });
    
    // Заполняем информацию об использовании
    usageText.textContent = recipeData.применение;
    featuresText.textContent = recipeData.особенности;
}

// Функция обновления отображения зернового рецепта
function updateRecipeDisplay(card, recipeData, weight) {
    const ingredientsContainer = card.querySelector('.recipe-ingredients');
    const nutritionContainer = card.querySelector('.nutrition-grid');
    const weightColumn = card.querySelector('.weight-column');
    
    // Обновляем заголовок колонки
    weightColumn.textContent = weight === '100g' ? 'Граммы (100г)' : 'Граммы (1кг)';
    
    // Очищаем контейнеры
    ingredientsContainer.innerHTML = '';
    nutritionContainer.innerHTML = '';
    
    // Заполняем ингредиенты
    const recipe = weight === '100g' ? recipeData.рецепт_100г : recipeData.рецепт_1кг;
    
    Object.entries(recipeData.состав).forEach(([ingredient, data]) => {
        const row = document.createElement('tr');
        const amount = recipe[ingredient];
        
        let ingredientCell = ingredient;
        if (data.изменено) {
            ingredientCell += ' <span class="badge badge--updated">⚠️</span>';
        } else if (data.новый) {
            ingredientCell += ' <span class="badge badge--new">🆕</span>';
        }
        
        row.innerHTML = `
            <td>${ingredientCell}</td>
            <td>${data.процент}%</td>
            <td>${amount}г</td>
            <td>${data.назначение}</td>
        `;
        
        ingredientsContainer.appendChild(row);
    });
    
    // Заполняем информацию о питательности
    Object.entries(recipeData.питательность).forEach(([key, value]) => {
        const nutritionItem = document.createElement('div');
        nutritionItem.className = 'nutrition-item';
        
        let label = key.replace('_', ' ');
        if (label === 'витамин a') label = 'Витамин A';
        else if (label === 'витамин d3') label = 'Витамин D3';
        else label = label.charAt(0).toUpperCase() + label.slice(1);
        
        nutritionItem.innerHTML = `
            <span class="nutrition-label">${label}:</span>
            <span class="nutrition-value">${value}</span>
        `;
        
        nutritionContainer.appendChild(nutritionItem);
    });
}

// Функция копирования зернового рецепта в буфер обмена
function copyRecipe(card) {
    const recipeType = card.dataset.recipe;
    const recipeData = seedMixtures[recipeType];
    const activeWeight = card.querySelector('.weight-btn--active').dataset.weight;
    
    if (!recipeData) return;
    
    const recipe = activeWeight === '100g' ? recipeData.рецепт_100г : recipeData.рецепт_1кг;
    const totalWeight = activeWeight === '100g' ? '100г' : '1кг';
    
    let recipeText = `🌾 ${recipeData.название}\n`;
    recipeText += `📏 Рецепт на ${totalWeight}:\n\n`;
    
    Object.entries(recipeData.состав).forEach(([ingredient, data]) => {
        const amount = recipe[ingredient];
        let statusMark = '';
        if (data.изменено) statusMark = ' ⚠️';
        else if (data.новый) statusMark = ' 🆕';
        recipeText += `• ${ingredient}${statusMark}: ${amount}г (${data.процент}%)\n`;
    });
    
    recipeText += `\n💡 Питательность:\n`;
    Object.entries(recipeData.питательность).forEach(([key, value]) => {
        let label = key.replace('_', ' ');
        if (label === 'витамин a') label = 'Витамин A';
        else if (label === 'витамин d3') label = 'Витамин D3';
        else label = label.charAt(0).toUpperCase() + label.slice(1);
        
        recipeText += `• ${label}: ${value}\n`;
    });
    
    copyToClipboard(recipeText, card.querySelector('.copy-btn'));
}

// Функция копирования яичного рецепта в буфер обмена
function copyEggRecipe(card) {
    const recipeType = card.dataset.eggRecipe;
    const recipeData = eggRecipes[recipeType];
    
    if (!recipeData) return;
    
    let recipeText = `🥚 ${recipeData.название}\n`;
    recipeText += `🎯 Назначение: ${recipeData.назначение}\n\n`;
    
    recipeText += `🛒 Ингредиенты:\n`;
    Object.entries(recipeData.ингредиенты).forEach(([ingredient, amount]) => {
        recipeText += `• ${ingredient}: ${amount}\n`;
    });
    
    recipeText += `\n👨‍🍳 Приготовление:\n`;
    recipeData.приготовление.forEach((step, index) => {
        recipeText += `${index + 1}. ${step}\n`;
    });
    
    recipeText += `\n📋 Применение:\n${recipeData.применение}\n`;
    recipeText += `\n💡 Особенности:\n${recipeData.особенности}\n`;
    
    copyToClipboard(recipeText, card.querySelector('.copy-egg-btn'));
}

// Универсальная функция копирования в буфер обмена
function copyToClipboard(text, button) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showCopyFeedback(button);
        }).catch(err => {
            console.error('Ошибка копирования:', err);
        });
    } else {
        // Fallback для старых браузеров
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showCopyFeedback(button);
        } catch (err) {
            console.error('Ошибка копирования:', err);
        }
        document.body.removeChild(textArea);
    }
}

// Функция показа обратной связи при копировании
function showCopyFeedback(button) {
    const originalText = button.textContent;
    
    button.textContent = '✅ Скопировано!';
    button.classList.add('btn--primary');
    button.classList.remove('btn--outline');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('btn--primary');
        button.classList.add('btn--outline');
    }, 2000);
}

// Функция скачивания CSV
function downloadCsv() {
    const csvUrl = 'https://ppl-ai-code-interpreter-files.s3.amazonaws.com/web/direct-files/83086cb67bd64a5ed5acaa0e8bdea690/3dc06d81-25cd-4806-b767-09102fbf0419/4a135f2e.csv';
    
    const link = document.createElement('a');
    link.href = csvUrl;
    link.download = 'updated_canary_seed_mixtures.csv';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Показываем обратную связь
    const originalText = downloadCsvBtn.textContent;
    downloadCsvBtn.textContent = '✅ Загружается...';
    downloadCsvBtn.disabled = true;
    
    setTimeout(() => {
        downloadCsvBtn.textContent = originalText;
        downloadCsvBtn.disabled = false;
    }, 2000);
}

// Функции для календаря (существующие)
function normalizeMonth(input) {
    return input.toLowerCase().trim();
}

function findMatchingMonths(input) {
    const normalized = normalizeMonth(input);
    return months.filter(month => 
        month.toLowerCase().includes(normalized)
    );
}

function showSuggestions(matches) {
    suggestions.innerHTML = '';
    
    if (matches.length === 0) {
        suggestions.classList.remove('show');
        return;
    }

    matches.forEach((month, index) => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.textContent = month.charAt(0).toUpperCase() + month.slice(1);
        div.addEventListener('click', () => selectSuggestion(month));
        suggestions.appendChild(div);
    });

    suggestions.classList.add('show');
    currentSuggestionIndex = -1;
}

function selectSuggestion(month) {
    monthInput.value = month.charAt(0).toUpperCase() + month.slice(1);
    suggestions.classList.remove('show');
    searchForMonth();
}

function searchForMonth() {
    const input = monthInput.value;
    const normalized = normalizeMonth(input);
    
    if (feedingData[normalized]) {
        showResults(normalized);
    } else {
        showError();
    }
}

function showResults(month) {
    const data = feedingData[month];
    
    // Заполняем заголовок
    monthTitle.textContent = month.charAt(0).toUpperCase() + month.slice(1);
    periodDescription.textContent = data.период;
    
    // Основной рацион
    grainMix.textContent = data.основной_рацион.зерносмесь;
    frequency.textContent = data.основной_рацион.частота;
    additional.textContent = data.основной_рацион.дополнительно;
    
    // Мягкие корма
    eggMix.textContent = data.мягкий_корм.яичная_смесь;
    greens.textContent = data.мягкий_корм.зелень;
    fruits.textContent = data.мягкий_корм.фрукты;
    
    // Витамины и питье
    vitamins.textContent = data.витамины;
    water.textContent = data.питье;
    
    // Возрастные группы
    forChicks.textContent = data.для_птенцов;
    forYoung.textContent = data.для_молодых;
    forAdult.textContent = data.для_взрослых;
    forElderly.textContent = data.для_пожилых;
    
    // Переключаем секции
    searchSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
}

function showError() {
    searchSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    errorSection.classList.remove('hidden');
}

function goBackToSearch() {
    resultsSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    searchSection.classList.remove('hidden');
    monthInput.focus();
}

function clearInput() {
    monthInput.value = '';
    suggestions.classList.remove('show');
    monthInput.focus();
}

function updateSuggestionHighlight(items) {
    items.forEach((item, index) => {
        item.classList.toggle('highlighted', index === currentSuggestionIndex);
    });
}

// Обработчики событий

// Навигация по табам
navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        switchTab(tab.dataset.tab);
    });
});

// Скачивание CSV
downloadCsvBtn.addEventListener('click', downloadCsv);

// Обработчики для календаря
monthInput.addEventListener('input', function(e) {
    const input = e.target.value;
    if (input.length > 0) {
        const matches = findMatchingMonths(input);
        showSuggestions(matches);
    } else {
        suggestions.classList.remove('show');
    }
});

monthInput.addEventListener('keydown', function(e) {
    const suggestionItems = suggestions.querySelectorAll('.suggestion-item');
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        currentSuggestionIndex = Math.min(currentSuggestionIndex + 1, suggestionItems.length - 1);
        updateSuggestionHighlight(suggestionItems);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        currentSuggestionIndex = Math.max(currentSuggestionIndex - 1, -1);
        updateSuggestionHighlight(suggestionItems);
    } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentSuggestionIndex >= 0 && suggestionItems[currentSuggestionIndex]) {
            const month = suggestionItems[currentSuggestionIndex].textContent.toLowerCase();
            selectSuggestion(month);
        } else {
            searchForMonth();
        }
    } else if (e.key === 'Escape') {
        suggestions.classList.remove('show');
        currentSuggestionIndex = -1;
    }
});

// Обработчики для всех кнопок и взаимодействий
document.addEventListener('click', function(e) {
    // Закрытие подсказок при клике вне
    if (!monthInput.contains(e.target) && !suggestions.contains(e.target)) {
        suggestions.classList.remove('show');
        currentSuggestionIndex = -1;
    }
    
    // Переключение весов в рецептах зерновых смесей
    if (e.target.classList.contains('weight-btn')) {
        const card = e.target.closest('.recipe-card');
        const weightBtns = card.querySelectorAll('.weight-btn');
        const recipeType = card.dataset.recipe;
        const weight = e.target.dataset.weight;
        
        // Обновляем активную кнопку
        weightBtns.forEach(btn => btn.classList.remove('weight-btn--active'));
        e.target.classList.add('weight-btn--active');
        
        // Обновляем отображение рецепта
        const recipeData = seedMixtures[recipeType];
        if (recipeData) {
            updateRecipeDisplay(card, recipeData, weight);
        }
    }
    
    // Копирование зернового рецепта
    if (e.target.classList.contains('copy-btn')) {
        const card = e.target.closest('.recipe-card');
        copyRecipe(card);
    }
    
    // Копирование яичного рецепта
    if (e.target.classList.contains('copy-egg-btn')) {
        const card = e.target.closest('.egg-recipe-card');
        copyEggRecipe(card);
    }
});

// Обработчики кнопок календаря
searchBtn.addEventListener('click', searchForMonth);
clearBtn.addEventListener('click', clearInput);
backBtn.addEventListener('click', goBackToSearch);
tryAgainBtn.addEventListener('click', goBackToSearch);

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    switchTab('calendar');
    monthInput.focus();
});