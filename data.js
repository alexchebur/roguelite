// =========================== Модуль данных ===========================  
const DataModule = (function() {
    
    // === СИСТЕМА ТИРОВ ПРИЛАГАТЕЛЬНЫХ (РАЗДЕЛЬНАЯ) ===
    const ADJECTIVE_TIERS = {
        // Общие пороги силы (val) для определения тира
        thresholds: {
            trash: 3,    // val <= 3
            common: 8,   // val <= 8
            rare: 15,    // val <= 15
            epic: 25,    // val <= 25
            legendary: Infinity // val > 25
        },

        // Списки слов для ОРУЖИЯ
        weapon: {
            trash: [
                { base: "Ветхий", she: "Ветхая", it: "Ветхое", plural: "Ветхие" },
                { base: "Погнутый", she: "Погнутая", it: "Погнутое", plural: "Погнутые" },
                { base: "Тупой", she: "Тупая", it: "Тупое", plural: "Тупые" }
            ],
            common: [
                { base: "Кованый", she: "Кованая", it: "Кованое", plural: "Кованые" },
                { base: "Стальной", she: "Стальная", it: "Стальное", plural: "Стальные" },
                { base: "Боевой", she: "Боевая", it: "Боевое", plural: "Боевые" }
            ],
            rare: [
                { base: "Острый", she: "Острая", it: "Острое", plural: "Острые" },
                { base: "Закаленный", she: "Закаленная", it: "Закаленное", plural: "Закаленные" },
                { base: "Тяжелый", she: "Тяжелая", it: "Тяжелое", plural: "Тяжелые" }
            ],
            epic: [
                { base: "Мифриловый", she: "Мифриловая", it: "Мифриловое", plural: "Мифриловые" },
                { base: "Зачарованный", she: "Зачарованная", it: "Зачарованное", plural: "Зачарованные" },
                { base: "Рунический", she: "Руническая", it: "Руническое", plural: "Рунические" }
            ],
            legendary: [
                { base: "Легендарный", she: "Легендарная", it: "Легендарное", plural: "Легендарные" },
                { base: "Божественный", she: "Божественная", it: "Божественное", plural: "Божественные" },
                { base: "Убийца богов", she: "Убийца богов", it: "Убийца богов", plural: "Убийцы богов" }
            ]
        },

        // Списки слов для БРОНИ
        armor: {
            trash: [
                { base: "Дырявый", she: "Дырявая", it: "Дырявое", plural: "Дырявые" },
                { base: "Грязный", she: "Грязная", it: "Грязное", plural: "Грязные" },
                { base: "Ветхий", she: "Ветхая", it: "Ветхое", plural: "Ветхие" }
            ],
            common: [
                { base: "Прочный", she: "Прочная", it: "Прочное", plural: "Прочные" },
                { base: "Крепкий", she: "Крепкая", it: "Крепкое", plural: "Крепкие" },
                { base: "Кожаный", she: "Кожаная", it: "Кожаное", plural: "Кожаные" }
            ],
            rare: [
                { base: "Укрепленный", she: "Укрепленная", it: "Укрепленное", plural: "Укрепленные" },
                { base: "Латный", she: "Латная", it: "Латное", plural: "Латные" },
                { base: "Массивный", she: "Массивная", it: "Массивное", plural: "Массивные" }
            ],
            epic: [
                { base: "Адамантиновый", she: "Адамантиновая", it: "Адамантиновое", plural: "Адамантиновые" },
                { base: "Зерцальный", she: "Зерцальная", it: "Зерцальное", plural: "Зерцальные" },
                { base: "Эфирный", she: "Эфирная", it: "Эфирное", plural: "Эфирные" }
            ],
            legendary: [
                { base: "Непробиваемый", she: "Непробиваемая", it: "Непробиваемое", plural: "Непробиваемые" },
                { base: "Благословенный", she: "Благословенная", it: "Благословенное", plural: "Благословенные" },
                { base: "Доспех титана", she: "Доспех титана", it: "Доспех титана", plural: "Доспехи титанов" }
            ]
        },

        // Списки слов для ОБЫЧНЫХ ПРЕДМЕТОВ (зелья, еда, свитки)
        consumable: {
            trash: [
                { base: "Старый", she: "Старая", it: "Старое", plural: "Старые" },
                { base: "Вонючий", she: "Вонючая", it: "Вонючее", plural: "Вонючие" }
            ],
            common: [
                { base: "Обычный", she: "Обычная", it: "Обычное", plural: "Обычные" },
                { base: "Свежий", she: "Свежая", it: "Свежее", plural: "Свежие" }
            ],
            rare: [
                { base: "Качественный", she: "Качественная", it: "Качественное", plural: "Качественные" },
                { base: "Ароматный", she: "Ароматная", it: "Ароматное", plural: "Ароматные" }
            ],
            epic: [
                { base: "Магический", she: "Магическая", it: "Магическое", plural: "Магические" },
                { base: "Редкий", she: "Редкая", it: "Редкое", plural: "Редкие" }
            ],
            legendary: [
                { base: "Артефактный", she: "Артефактная", it: "Артефактное", plural: "Артефактные" },
                { base: "Бесконечный", she: "Бесконечная", it: "Бесконечное", plural: "Бесконечные" }
            ]
        }
    };

    const ENEMY_TYPES = [
        // ==========================================
        // === УРОВЕНЬ 1-3 (Начальные) ===
        // ==========================================
        
        // --- БАЗОВЫЕ ---
        { 
            name: "Крыса", 
            char: getChar('ENEMY_RAT'), 
            color: "#795548", 
            hp: [8, 12], atk: [1, 1], def: [0, 0], 
            lootType: "food", speed: 10, range: 1,
            biomes: ['dungeon', 'cave', 'rogue', 'cellular']
        },
        { 
            name: "Кобольд", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#4CAF50", 
            hp: [12, 18], atk: [1, 1], def: [0, 1], 
            lootType: "gold", speed: 13, range: 1,
            biomes: ['dungeon', 'cave', 'rogue', 'cellular']
        },
        { 
            name: "Гоблин", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#4CAF50", 
            hp: [12, 18], atk: [1, 2], def: [0, 1], 
            lootType: "gold", speed: 10, range: 1,
            biomes: ['dungeon', 'cave', 'rogue', 'cellular']
        },
        { 
            name: "Троглодит", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#aaddff", 
            hp: [12, 18], atk: [1, 2], def: [0, 1], 
            lootType: "gold", speed: 10, range: 1,
            biomes: ['icy', 'cave', 'cellular']
        },
        { 
            name: "Волк", 
            char: getChar('ENEMY_WOLF'), 
            color: "#9E9E9E", 
            hp: [15, 22], atk: [2, 3], def: [0, 1], 
            lootType: "food", speed: 10, range: 1,
            biomes: ['cave', 'icy', 'cellular', 'rogue']
        },

        // --- ВАРИАЦИИ КРЫСЫ ---
        { 
            name: "Бешеная Крыса", 
            char: getChar('ENEMY_RAT'), 
            color: "#8d6e63", 
            hp: [10, 14], atk: [2, 2], def: [0, 0], 
            lootType: "food", speed: 12, range: 1,
            biomes: ['dungeon', 'cave', 'rogue', 'cellular']
        },
        { 
            name: "Гигантская Крыса", 
            char: getChar('ENEMY_RAT'), 
            color: "#5d4037", 
            hp: [14, 18], atk: [1, 2], def: [1, 1], 
            lootType: "food", speed: 9, range: 1,
            biomes: ['dungeon', 'cave', 'cellular']
        },
        { 
            name: "Чумная Крыса", 
            char: getChar('ENEMY_RAT'), 
            color: "#aeea00", 
            hp: [8, 12], atk: [1, 1], def: [0, 0], 
            lootType: "food", speed: 11, range: 1,
            biomes: ['dungeon', 'rogue', 'cellular']
        },

        // --- ВАРИАЦИИ КОБОЛЬДА ---
        { 
            name: "Пещерный Кобольд", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#2e7d32", 
            hp: [14, 20], atk: [1, 2], def: [1, 1], 
            lootType: "gold", speed: 12, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Кобольд-разведчик", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#66bb6a", 
            hp: [10, 16], atk: [1, 1], def: [0, 1], 
            lootType: "gold", speed: 15, range: 1,
            biomes: ['dungeon', 'rogue']
        },
        { 
            name: "Кобольд-шахтер", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#4caf50", 
            hp: [12, 18], atk: [2, 3], def: [0, 1], 
            lootType: "gold", speed: 11, range: 1,
            biomes: ['dungeon', 'cave']
        },

        // --- ВАРИАЦИИ ГОБЛИНА ---
        { 
            name: "Гоблин-мародер", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#388e3c", 
            hp: [14, 20], atk: [2, 3], def: [0, 1], 
            lootType: "gold", speed: 11, range: 1,
            biomes: ['dungeon', 'rogue']
        },
        { 
            name: "Хромой Гоблин", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#81c784", 
            hp: [10, 14], atk: [1, 1], def: [0, 0], 
            lootType: "gold", speed: 8, range: 1,
            biomes: ['dungeon', 'cave', 'rogue', 'cellular']
        },
        { 
            name: "Гоблин-вор", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#4caf50", 
            hp: [12, 18], atk: [1, 2], def: [0, 1], 
            lootType: "gold", speed: 14, range: 1,
            biomes: ['rogue', 'dungeon']
        },

        // --- ВАРИАЦИИ ТРОГЛОДИТА ---
        { 
            name: "Ледяной Троглодит", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#b3e5fc", 
            hp: [14, 20], atk: [1, 2], def: [1, 2], 
            lootType: "gold", speed: 9, range: 1,
            biomes: ['icy']
        },
        { 
            name: "Слепой Троглодит", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#81d4fa", 
            hp: [12, 18], atk: [2, 3], def: [0, 1], 
            lootType: "gold", speed: 11, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Троглодит-охотник", 
            char: getChar('ENEMY_GOBLIN'), 
            color: "#4fc3f7", 
            hp: [12, 18], atk: [1, 2], def: [0, 1], 
            lootType: "food", speed: 12, range: 1,
            biomes: ['icy', 'cave']
        },

        // --- ВАРИАЦИИ ВОЛКА ---
        { 
            name: "Серый Волк", 
            char: getChar('ENEMY_WOLF'), 
            color: "#757575", 
            hp: [15, 22], atk: [2, 3], def: [0, 1], 
            lootType: "food", speed: 11, range: 1,
            biomes: ['cave', 'rogue']
        },
        { 
            name: "Бледный Волк", 
            char: getChar('ENEMY_WOLF'), 
            color: "#eeeeee", 
            hp: [14, 20], atk: [2, 3], def: [0, 1], 
            lootType: "food", speed: 12, range: 1,
            biomes: ['icy']
        },
        { 
            name: "Подземный Волк", 
            char: getChar('ENEMY_WOLF'), 
            color: "#616161", 
            hp: [18, 25], atk: [2, 3], def: [1, 2], 
            lootType: "food", speed: 10, range: 1,
            biomes: ['cave', 'cellular', 'dungeon']
        },

        // ==========================================
        // === УРОВЕНЬ 4-6 (Средние) ===
        // ==========================================

        // --- БАЗОВЫЕ ---
        { 
            name: "Бандит", 
            char: getChar('ENEMY_BANDIT'), 
            color: "#FF9800", 
            hp: [18, 25], atk: [2, 4], def: [0, 1], 
            lootType: "weapon", speed: 10, range: 1,
            biomes: ['rogue', 'dungeon']
        },
        { 
            name: "Скелет-лучник", 
            char: getChar('ENEMY_SKELETON'), 
            color: "#B0BEC5", 
            hp: [15, 15], atk: [1, 2], def: [1, 1], 
            lootType: "gold", speed: 8, range: 6,
            biomes: ['dungeon', 'rogue', 'boss']
        },
        { 
            name: "Слизень", 
            char: getChar('ENEMY_SLIME'), 
            color: "#00BCD4", 
            hp: [20, 30], atk: [1, 1], def: [1, 2], 
            lootType: "food", speed: 3, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Орк-разведчик", 
            char: getChar('ENEMY_ORC'), 
            color: "#8BC34A", 
            hp: [25, 35], atk: [3, 4], def: [1, 2], 
            lootType: "weapon", speed: 9, range: 1,
            biomes: ['dungeon', 'arena', 'rogue', 'cave', 'boss']
        },

        // --- ВАРИАЦИИ БАНДИТА ---
        { 
            name: "Дорожный Разбойник", 
            char: getChar('ENEMY_BANDIT'), 
            color: "#F57C00", 
            hp: [20, 28], atk: [3, 5], def: [0, 1], 
            lootType: "weapon", speed: 11, range: 1,
            biomes: ['rogue', 'dungeon']
        },
        { 
            name: "Бандит-следопыт", 
            char: getChar('ENEMY_BANDIT'), 
            color: "#FFB74D", 
            hp: [18, 25], atk: [2, 4], def: [0, 1], 
            lootType: "gold", speed: 13, range: 1,
            biomes: ['rogue']
        },
        { 
            name: "Главарь шайки", 
            char: getChar('ENEMY_BANDIT'), 
            color: "#E65100", 
            hp: [25, 35], atk: [3, 5], def: [1, 2], 
            lootType: "weapon", speed: 9, range: 1,
            biomes: ['rogue', 'dungeon']
        },

        // --- ВАРИАЦИИ СКЕЛЕТА ---
        { 
            name: "Костяной Стрелок", 
            char: getChar('ENEMY_SKELETON'), 
            color: "#CFD8DC", 
            hp: [15, 15], atk: [2, 3], def: [1, 1], 
            lootType: "gold", speed: 8, range: 6,
            biomes: ['dungeon', 'rogue']
        },
        { 
            name: "Проклятый Скелет", 
            char: getChar('ENEMY_SKELETON'), 
            color: "#90A4AE", 
            hp: [18, 18], atk: [1, 2], def: [2, 2], 
            lootType: "gold", speed: 7, range: 6,
            biomes: ['dungeon', 'boss']
        },
        { 
            name: "Скелет-дозорный", 
            char: getChar('ENEMY_SKELETON'), 
            color: "#B0BEC5", 
            hp: [15, 15], atk: [1, 2], def: [1, 1], 
            lootType: "gold", speed: 9, range: 6,
            biomes: ['rogue', 'dungeon']
        },

        // --- ВАРИАЦИИ СЛИЗНЯ ---
        { 
            name: "Кислотный Слизень", 
            char: getChar('ENEMY_SLIME'), 
            color: "#00E676", 
            hp: [20, 30], atk: [2, 3], def: [1, 2], 
            lootType: "food", speed: 3, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Ледяной Слизень", 
            char: getChar('ENEMY_SLIME'), 
            color: "#80DEEA", 
            hp: [22, 32], atk: [1, 2], def: [2, 3], 
            lootType: "food", speed: 2, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Ядовитый Слизень", 
            char: getChar('ENEMY_SLIME'), 
            color: "#76FF03", 
            hp: [18, 28], atk: [1, 2], def: [1, 2], 
            lootType: "food", speed: 4, range: 1,
            biomes: ['cellular', 'cave']
        },

        // --- ВАРИАЦИИ ОРКА ---
        { 
            name: "Орк-воин", 
            char: getChar('ENEMY_ORC'), 
            color: "#689F38", 
            hp: [28, 38], atk: [4, 5], def: [2, 3], 
            lootType: "weapon", speed: 8, range: 1,
            biomes: ['dungeon', 'arena', 'boss']
        },
        { 
            name: "Орк-берсерк", 
            char: getChar('ENEMY_ORC'), 
            color: "#AED581", 
            hp: [25, 35], atk: [5, 6], def: [1, 2], 
            lootType: "weapon", speed: 10, range: 1,
            biomes: ['arena', 'rogue']
        },
        { 
            name: "Орк-шаман", 
            char: getChar('ENEMY_ORC'), 
            color: "#8BC34A", 
            hp: [22, 32], atk: [3, 4], def: [1, 2], 
            lootType: "weapon", speed: 9, range: 1,
            biomes: ['dungeon', 'cave', 'boss']
        },

        // ==========================================
        // === УРОВЕНЬ 7-9 (Продвинутые) ===
        // ==========================================

        // --- БАЗОВЫЕ ---
        { 
            name: "Зомби", 
            char: getChar('ENEMY_ZOMBIE'), 
            color: "#607D8B", 
            hp: [40, 55], atk: [4, 7], def: [1, 3], 
            lootType: "gold", speed: 3, range: 1,
            biomes: ['dungeon', 'boss', 'rogue']
        },
        { 
            name: "Гарпия", 
            char: getChar('ENEMY_HARPY'), 
            color: "#E91E63", 
            hp: [30, 45], atk: [6, 9], def: [0, 1], 
            lootType: "weapon", speed: 12, range: 5,
            biomes: ['cave', 'arena', 'boss']
        },
        { 
            name: "Призрак", 
            char: getChar('ENEMY_GHOST'), 
            color: "#7C4DFF", 
            hp: [25, 35], atk: [5, 8], def: [0, 1], 
            lootType: "gold", speed: 8, range: 1,
            biomes: ['dungeon', 'rogue', 'boss']
        },
        { 
            name: "Вампир", 
            char: getChar('ENEMY_VAMPIRE'), 
            color: "#C62828", 
            hp: [50, 70], atk: [7, 10], def: [2, 4], 
            lootType: "weapon", speed: 8, range: 1,
            biomes: ['dungeon', 'boss']
        },

        // --- ВАРИАЦИИ ЗОМБИ ---
        { 
            name: "Гнилой Зомби", 
            char: getChar('ENEMY_ZOMBIE'), 
            color: "#546E7A", 
            hp: [45, 60], atk: [4, 7], def: [2, 4], 
            lootType: "gold", speed: 2, range: 1,
            biomes: ['dungeon', 'rogue']
        },
        { 
            name: "Быстрый Зомби", 
            char: getChar('ENEMY_ZOMBIE'), 
            color: "#78909C", 
            hp: [35, 50], atk: [5, 8], def: [1, 2], 
            lootType: "gold", speed: 6, range: 1,
            biomes: ['dungeon', 'boss']
        },
        { 
            name: "Разлагающийся Труп", 
            char: getChar('ENEMY_ZOMBIE'), 
            color: "#455A64", 
            hp: [40, 55], atk: [3, 6], def: [1, 3], 
            lootType: "food", speed: 3, range: 1,
            biomes: ['dungeon', 'rogue']
        },

        // --- ВАРИАЦИИ ГАРПИИ ---
        { 
            name: "Старшая Гарпия", 
            char: getChar('ENEMY_HARPY'), 
            color: "#AD1457", 
            hp: [35, 50], atk: [7, 10], def: [1, 2], 
            lootType: "weapon", speed: 13, range: 5,
            biomes: ['cave', 'arena']
        },
        { 
            name: "Гарпия-фурия", 
            char: getChar('ENEMY_HARPY'), 
            color: "#D81B60", 
            hp: [30, 45], atk: [8, 11], def: [0, 1], 
            lootType: "weapon", speed: 14, range: 5,
            biomes: ['arena', 'boss']
        },
        { 
            name: "Падшая Гарпия", 
            char: getChar('ENEMY_HARPY'), 
            color: "#EC407A", 
            hp: [28, 40], atk: [6, 9], def: [0, 1], 
            lootType: "gold", speed: 11, range: 5,
            biomes: ['cave', 'rogue']
        },

        // --- ВАРИАЦИИ ПРИЗРАКА ---
        { 
            name: "Блуждающий Дух", 
            char: getChar('ENEMY_GHOST'), 
            color: "#9575CD", 
            hp: [25, 35], atk: [5, 8], def: [0, 1], 
            lootType: "gold", speed: 9, range: 1,
            biomes: ['dungeon', 'rogue']
        },
        { 
            name: "Теневой Призрак", 
            char: getChar('ENEMY_GHOST'), 
            color: "#673AB7", 
            hp: [30, 40], atk: [6, 9], def: [1, 2], 
            lootType: "gold", speed: 8, range: 1,
            biomes: ['dungeon', 'boss']
        },
        { 
            name: "Плачущий Дух", 
            char: getChar('ENEMY_GHOST'), 
            color: "#B39DDB", 
            hp: [22, 32], atk: [4, 7], def: [0, 1], 
            lootType: "gold", speed: 7, range: 1,
            biomes: ['rogue', 'dungeon']
        },

        // --- ВАРИАЦИИ ВАМПИРА ---
        { 
            name: "Вампир-аристократ", 
            char: getChar('ENEMY_VAMPIRE'), 
            color: "#B71C1C", 
            hp: [55, 75], atk: [8, 11], def: [3, 5], 
            lootType: "weapon", speed: 9, range: 1,
            biomes: ['dungeon', 'boss']
        },
        { 
            name: "Вампир-отродье", 
            char: getChar('ENEMY_VAMPIRE'), 
            color: "#D32F2F", 
            hp: [45, 65], atk: [7, 10], def: [2, 4], 
            lootType: "weapon", speed: 10, range: 1,
            biomes: ['dungeon', 'rogue']
        },
        { 
            name: "Ночной Сталкер", 
            char: getChar('ENEMY_VAMPIRE'), 
            color: "#E53935", 
            hp: [50, 70], atk: [9, 12], def: [2, 4], 
            lootType: "weapon", speed: 11, range: 1,
            biomes: ['boss', 'rogue']
        },

        // ==========================================
        // === УРОВЕНЬ 10+ (Элита) ===
        // ==========================================

        // --- БАЗОВЫЕ ---
        { 
            name: "Тролль", 
            char: getChar('ENEMY_TROLL'), 
            color: "#4CAF50", 
            hp: [70, 100], atk: [8, 12], def: [2, 3], 
            lootType: "gold", speed: 9, range: 1,
            biomes: ['cave', 'arena']
        },
        { 
            name: "Лич", 
            char: getChar('ENEMY_LICH'), 
            color: "#7B1FA2", 
            hp: [60, 85], atk: [10, 12], def: [2, 3], 
            lootType: "weapon", speed: 10, range: 8,
            biomes: ['boss', 'rogue']
        },
        { 
            name: "Голем", 
            char: getChar('ENEMY_GOLEM'), 
            color: "#90A4AE", 
            hp: [100, 150], atk: [10, 14], def: [6, 10], 
            lootType: "gold", speed: 8, range: 1,
            biomes: ['rogue', 'arena', 'fortress']
        },
        { 
            name: "Дракон", 
            char: getChar('ENEMY_DRAGON'), 
            color: "#FF5722", 
            hp: [90, 130], atk: [12, 18], def: [4, 7], 
            lootType: "weapon", speed: 10, range: 10,
            biomes: ['boss', 'arena']
        },

        // --- ВАРИАЦИИ ТРОЛЛЯ ---
        { 
            name: "Пещерный Тролль", 
            char: getChar('ENEMY_TROLL'), 
            color: "#388E3C", 
            hp: [75, 110], atk: [9, 13], def: [3, 4], 
            lootType: "gold", speed: 8, range: 1,
            biomes: ['cave']
        },
        { 
            name: "Боевой Тролль", 
            char: getChar('ENEMY_TROLL'), 
            color: "#2E7D32", 
            hp: [80, 120], atk: [10, 14], def: [3, 5], 
            lootType: "weapon", speed: 9, range: 1,
            biomes: ['arena', 'boss']
        },
        { 
            name: "Горный Тролль", 
            char: getChar('ENEMY_TROLL'), 
            color: "#43A047", 
            hp: [85, 130], atk: [8, 12], def: [4, 6], 
            lootType: "gold", speed: 7, range: 1,
            biomes: ['cave', 'arena']
        },

        // --- ВАРИАЦИИ ЛИЧА ---
        { 
            name: "Древний Лич", 
            char: getChar('ENEMY_LICH'), 
            color: "#4A148C", 
            hp: [70, 95], atk: [11, 13], def: [3, 4], 
            lootType: "weapon", speed: 9, range: 8,
            biomes: ['boss', 'rogue']
        },
        { 
            name: "Лич-некромант", 
            char: getChar('ENEMY_LICH'), 
            color: "#6A1B9A", 
            hp: [65, 90], atk: [10, 12], def: [2, 3], 
            lootType: "weapon", speed: 10, range: 8,
            biomes: ['dungeon', 'boss']
        },
        { 
            name: "Темный Маг", 
            char: getChar('ENEMY_LICH'), 
            color: "#8E24AA", 
            hp: [60, 85], atk: [12, 14], def: [2, 3], 
            lootType: "weapon", speed: 11, range: 8,
            biomes: ['rogue', 'boss']
        },

        // --- ВАРИАЦИИ ГОЛЕМА ---
        { 
            name: "Каменный Голем", 
            char: getChar('ENEMY_GOLEM'), 
            color: "#78909C", 
            hp: [110, 160], atk: [11, 15], def: [7, 11], 
            lootType: "gold", speed: 7, range: 1,
            biomes: ['rogue', 'arena']
        },
        { 
            name: "Железный Голем", 
            char: getChar('ENEMY_GOLEM'), 
            color: "#546E7A", 
            hp: [120, 180], atk: [12, 16], def: [8, 12], 
            lootType: "gold", speed: 6, range: 1,
            biomes: ['fortress', 'arena']
        },
        { 
            name: "Руинный Страж", 
            char: getChar('ENEMY_GOLEM'), 
            color: "#90A4AE", 
            hp: [100, 150], atk: [10, 14], def: [6, 10], 
            lootType: "gold", speed: 8, range: 1,
            biomes: ['rogue', 'fortress']
        },

        // --- ВАРИАЦИИ ДРАКОНА ---
        { 
            name: "Молодой Дракон", 
            char: getChar('ENEMY_DRAGON'), 
            color: "#FF7043", 
            hp: [80, 120], atk: [10, 16], def: [3, 6], 
            lootType: "weapon", speed: 11, range: 10,
            biomes: ['arena', 'boss']
        },
        { 
            name: "Древний Дракон", 
            char: getChar('ENEMY_DRAGON'), 
            color: "#D84315", 
            hp: [100, 150], atk: [14, 20], def: [5, 8], 
            lootType: "weapon", speed: 9, range: 10,
            biomes: ['boss']
        },
        { 
            name: "Ледяной Виверна", 
            char: getChar('ENEMY_DRAGON'), 
            color: "#FFAB91", 
            hp: [85, 125], atk: [11, 17], def: [4, 7], 
            lootType: "weapon", speed: 12, range: 10,
            biomes: ['arena', 'icy']
        },

        // ==========================================
        // === СПЕЦИФИЧЕСКИЕ ДЛЯ БИОМОВ ===
        // ==========================================
        
        // --- ЛЕДЯНЫЕ (ICY) ---
        { 
            name: "Ледяной Паук", 
            char: getChar('ENEMY_SPIDER'), 
            color: "#aaddff", 
            hp: [15, 25], atk: [3, 5], def: [1, 2], 
            lootType: "gold", speed: 11, range: 1,
            biomes: ['icy']
        },
        { 
            name: "Снежный Йети", 
            char: getChar('ENEMY_TROLL'), 
            color: "#ffffff", 
            hp: [60, 90], atk: [8, 12], def: [3, 5], 
            lootType: "food", speed: 7, range: 1,
            biomes: ['icy']
        },
        { 
            name: "Ледяной Элементаль", 
            char: getChar('ENEMY_GOLEM'), 
            color: "#E1F5FE", 
            hp: [50, 70], atk: [6, 9], def: [4, 6], 
            lootType: "gold", speed: 6, range: 1,
            biomes: ['icy']
        },

        // --- ПЕЩЕРНЫЕ (CAVE) ---
        { 
            name: "Гигантский Паук", 
            char: getChar('ENEMY_SPIDER'), 
            color: "#3E2727", 
            hp: [25, 35], atk: [4, 6], def: [1, 2], 
            lootType: "food", speed: 10, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Пещерная Летучая Мышь", 
            char: getChar('ENEMY_RAT'), // Используем спрайт крысы как базу или создайте ENEMY_BAT
            color: "#4E342E", 
            hp: [10, 15], atk: [2, 3], def: [0, 0], 
            lootType: "food", speed: 14, range: 1,
            biomes: ['cave', 'cellular']
        },
        { 
            name: "Каменный Червь", 
            char: getChar('ENEMY_SLIME'), 
            color: "#795548", 
            hp: [30, 45], atk: [3, 5], def: [3, 5], 
            lootType: "gold", speed: 4, range: 1,
            biomes: ['cave', 'cellular']
        },

        // --- РУИНЫ (ROGUE) ---
        { 
            name: "Разбойник-убийца", 
            char: getChar('ENEMY_BANDIT'), 
            color: "#BF360C", 
            hp: [22, 30], atk: [4, 6], def: [1, 2], 
            lootType: "weapon", speed: 12, range: 1,
            biomes: ['rogue']
        },
        { 
            name: "Проклятый Рыцарь", 
            char: getChar('ENEMY_SKELETON'), 
            color: "#455A64", 
            hp: [40, 55], atk: [5, 7], def: [3, 5], 
            lootType: "weapon", speed: 7, range: 1,
            biomes: ['rogue', 'dungeon']
        },
        { 
            name: "Теневой Вор", 
            char: getChar('ENEMY_GHOST'), 
            color: "#311B92", 
            hp: [20, 30], atk: [6, 9], def: [0, 1], 
            lootType: "gold", speed: 13, range: 1,
            biomes: ['rogue']
        },

        // --- АРЕНЫ (ARENA) ---
        { 
            name: "Гладиатор", 
            char: getChar('ENEMY_ORC'), 
            color: "#FF6F00", 
            hp: [45, 60], atk: [6, 8], def: [3, 5], 
            lootType: "weapon", speed: 9, range: 1,
            biomes: ['arena']
        },
        { 
            name: "Боевой Лютоволк", 
            char: getChar('ENEMY_WOLF'), 
            color: "#5D4037", 
            hp: [35, 50], atk: [5, 7], def: [2, 3], 
            lootType: "food", speed: 12, range: 1,
            biomes: ['arena']
        },
        { 
            name: "Чемпион Арены", 
            char: getChar('ENEMY_BANDIT'), 
            color: "#FF3D00", 
            hp: [50, 70], atk: [7, 10], def: [2, 4], 
            lootType: "weapon", speed: 10, range: 1,
            biomes: ['arena', 'boss']
        }
    ];

    const ITEM_TYPES = [
        // === МЕЛЕЕ ОРУЖИЕ ===
        { type: "weapon", char: getChar('ITEM_SWORD'), color: "#FFD700", baseName: "Меч", stat: "atk", val: [2, 5], gender: "he", plural: false, meleeType: true, range: 1 },
        { type: "weapon", char: getChar('ITEM_AXE'), color: "#FFD700", baseName: "Топор", stat: "atk", val: [3, 7], gender: "he", plural: false, meleeType: true, range: 1 },
        { type: "weapon", char: getChar('ITEM_MACE'), color: "#FFD700", baseName: "Булава", stat: "atk", val: [2, 6], gender: "she", plural: false, meleeType: true, range: 1 },
        { type: "weapon", char: getChar('ITEM_DAGGER'), color: "#FF9800", baseName: "Кинжал", stat: "atk", val: [1, 3], gender: "he", plural: false, meleeType: true, range: 1 },
        { type: "weapon", char: getChar('ITEM_SPEAR'), color: "#FFD700", baseName: "Копьё", stat: "atk", val: [4, 8], gender: "it", plural: false, meleeType: true, range: 1 },
        
        // === ДИСТАНЦИОННОЕ ОРУЖИЕ ===
        { type: "weapon", char: getChar('ITEM_BOW'), color: "#FF9800", baseName: "Лук", stat: "atk", val: [3, 6], gender: "he", plural: false, meleeType: false, range: 15, maxAmmo: 20 },
        { type: "weapon", char: getChar('ITEM_CROSSBOW'), color: "#FF9800", baseName: "Арбалет", stat: "atk", val: [5, 9], gender: "he", plural: false, meleeType: false, range: 10, maxAmmo: 15 },
        { type: "weapon", char: getChar('ITEM_STAFF'), color: "#B39DDB", baseName: "Посох огня", stat: "atk", val: [2, 4], gender: "he", plural: false, meleeType: false, range: 16, maxAmmo: 50 },
        
        // === БРОНЯ ===
        { type: "armor", char: getChar('ITEM_ARMOR_LEATHER'), color: "#9E9E9E", baseName: "Кожаная броня", stat: "def", val: [1, 3], gender: "she", plural: false },
        { type: "armor", char: getChar('ITEM_ARMOR_CHAIN'), color: "#9E9E9E", baseName: "Кольчуга", stat: "def", val: [3, 6], gender: "she", plural: false },
        { type: "armor", char: getChar('ITEM_SHIELD'), color: "#795548", baseName: "Щит", stat: "def", val: [2, 4], gender: "he", plural: false },
        { type: "armor", char: getChar('ITEM_GREAVES'), color: "#4CAF50", baseName: "Наголенники", stat: "def", val: [1, 3], gender: "he", plural: true },
        { type: "armor", char: getChar('ITEM_CLOAK'), color: "#8D6E63", baseName: "Плащ теней", stat: "def", val: [2, 3], gender: "he", plural: false },
        { type: "armor", char: getChar('ITEM_HELMET'), color: "#607D8B", baseName: "Шлем", stat: "def", val: [1, 2], gender: "he", plural: false },
        { type: "armor", char: getChar('ITEM_GLOVES'), color: "#8D6E63", baseName: "Перчатки", stat: "def", val: [1, 2], gender: "she", plural: true },
    

        // === КНИГИ (ЛОР) ===
        { 
            type: "book", 
            char: getChar('ITEM_BOOK'), 
            color: "#A67C52", 
            baseName: "Старая книга", 
            gender: "she", 
            plural: false,
            val: [0, 0] 
        },

        // === СВИТОК ТЕЛЕПОРТАЦИИ ===
        { 
            type: "scroll_teleport", 
            char: getChar('ITEM_SCROLL'), 
            color: "#E0FFFF", 
            baseName: "Свиток телепортации", 
            effect: "teleport_exit", 
            val: [0, 0], 
            gender: "he", 
            plural: false 
        },

        // === ЗОЛОТО ===
        { type: "gold", char: getChar('ITEM_GOLD'), color: "#FFD700", baseName: "Монеты", val: [5, 15] },
        
        // === ЗЕЛЬЯ И ЕДА ===
        { 
            type: "potion_hp", 
            char: getChar('ITEM_POTION_HP'), 
            color: "#f44336", 
            baseName: "Зелье лечения", 
            effect: "heal", 
            val: [10, 20],
            gender: "it",   // Оно (зелье)
            plural: false
        },
        { 
            type: "potion_hp", 
            char: getChar('ITEM_ELIXIR'), 
            color: "#f44336", 
            baseName: "Эликсир жизни", 
            effect: "heal", 
            val: [25, 40],
            gender: "he",   // Он (эликсир)
            plural: false
        },
        { 
            type: "food", 
            char: getChar('ITEM_FOOD_BREAD'), 
            color: "#8BC34A", 
            baseName: "Хлеб и сыр", 
            effect: "heal", 
            val: [5, 10],
            gender: "he",   // Он (хлеб)
            plural: false
        },
        { 
            type: "food", 
            char: getChar('ITEM_FOOD_MEAT'), 
            color: "#8BC34A", 
            baseName: "Жареная крыса", 
            effect: "heal", 
            val: [8, 12],
            gender: "she",  // Она (крыса)
            plural: false
        },

        // === СИЛОВЫЕ ЗЕЛЬЯ ===
        { 
            type: "potion_str", 
            char: getChar('ITEM_POTION_STR'), 
            color: "#ff9800", 
            baseName: "Зелье силы", 
            effect: "buff_atk", 
            val: [1, 2],
            duration: 100, 
            gender: "it",   // Оно (зелье)
            plural: false
        },
        { 
            type: "potion_str", 
            char: getChar('ITEM_BERSERK'), 
            color: "#ff9800", 
            baseName: "Настой берсерка", 
            effect: "buff_atk", 
            val: [3, 5],
            duration: 100, 
            gender: "he",   // Он (настой)
            plural: false
        },
        
        // === ЗЕЛЬЕ ЗАЩИТЫ ===
        { 
            type: "potion_def", 
            char: '!', 
            color: "#00bcd4", 
            baseName: "Зелье защиты", 
            effect: "buff_def", 
            val: [2, 4],
            duration: 100,
            gender: "it",   // Оно (зелье)
            plural: false
        },

        // === ЗЕЛЬЕ ВЫНОСЛИВОСТИ ===
        { 
            type: "potion_stamina", 
            char: getChar('ITEM_POTION_HP'), 
            color: "#4CAF50",                
            baseName: "Зелье отдыха", 
            effect: "restore_stamina",       
            val: [100, 100],                 
            gender: "it",   // Оно (зелье)
            plural: false
        },
        // В файле data.js, внутри массива ITEM_TYPES ЗЕЛЬЕ ЯСНОВИДЕНИЯ
        { 
            type: "potion_vision", 
            char: getChar('ITEM_POTION_HP'), // Можно использовать спрайт зелья
            color: "#E0FFFF",                // Светло-голубой (цвет ясновидения)
            baseName: "Зелье Ясновидения", 
            effect: "buff_vision",           // Уникальный ID эффекта
            val: [0, 0],                     // Не влияет на статы
            duration: 300,                   // Длительность: 300 ходов
            gender: "it",   
            plural: false
        },
        
    ];
// В data.js, после ADJECTIVE_TIERS и ITEM_TYPES

    const UNIQUE_ITEM_TEMPLATES = [
        {
            id: "unique_armor_dark_lord",
            baseType: "armor",
            baseName: "Броня Повелителя Тьмы",
            uniquePrefix: "Сверхредкая Ультрадревняя",
            def: [15, 20], // Значительно выше обычных значений
            color: "#9b59b6", // Фиолетовый (эпический)
            desc: "Излучает холодную ауру власти."
        },

        // В файле data.js, внутри массива UNIQUE_ITEM_TEMPLATES
        {
            id: "unique_armor_wind_boots",
            baseType: "armor",             // Экипируется в слот брони
            baseName: "Сапоги Ветра",
            uniquePrefix: "Легкие",
            def: [2, 4],                   // Небольшая защита
            color: "#87CEEB",              // Небесно-голубой
            char: getChar('ITEM_GREAVES'), // Используем спрайт наголенников/сапог
            desc: "Эти сапоги окутаны вихрем. Враги вокруг вас движутся словно сквозь кисель."
        },

        {
            id: "unique_helm_vision",      // Уникальный ID для проверки
            baseType: "armor",             // Тип предмета (броня)
            baseName: "Шлем зоркости",     // Имя
            uniquePrefix: "Древний",       // Префикс для красивого названия
            def: [3, 5],                   // Защита (хороший шлем)
            color: "#00FFFF",              // Циановый цвет (магический)
            char: getChar('ITEM_HELMET'),  // Спрайт обычного шлема
            desc: "Этот шлем позволяет видеть то, что скрыто от глаз обычных смертных."
        },
        
        {
            id: "unique_weapon_excalibur",
            baseType: "weapon",
            baseName: "Святой Меч",
            uniquePrefix: "Благословенный Светом",
            atk: [18, 25],
            color: "#f1c40f", // Золотой
            desc: "Клинок, рассекающий тьму."
        },
        {
            id: "unique_item_ring_power",
            baseType: "armor", // Кольца часто идут как броня/аксессуар
            baseName: "Кольцо Всевластия",
            uniquePrefix: "Проклятое",
            def: [2, 2],
            color: "#e74c3c", // Красный
            desc: "Дает силу, но требует жертв."
        },
        {
            id: "unique_scroll_teleport_ancient",
            baseType: "scroll_teleport",
            baseName: "Свиток Возврата",
            uniquePrefix: "Изначальный",
            color: "#00ffff", // Циан
            desc: "Пахнет озоном и древней магией."
        },

        {
            id: "unique_item_scroll_citadel",
            baseType: "scroll_citadel",
            baseName: "Свиток Низвержения",
            uniquePrefix: "Последний",
            color: "#f1c40f", // Золотой
            desc: "Дар призрака Реммнара-Книжника."
        },

        {
            id: "unique_misc_jade_medallion",
            baseType: "misc",
            baseName: "Медальон-глаз",
            uniquePrefix: "Яшмовый",
            color: "#f1c40f", // Золотой
            desc: "Трофей с пленного солдата Безмолвной армии."
        },

        // В массив UNIQUE_ITEM_TEMPLATES добавь этот объект:
        {
            id: "unique_item_moon_crystal",
            baseType: "misc", // Или 'weapon', если хочешь, чтобы он был в слоте оружия
            baseName: "Лунный Кристалл",
            uniquePrefix: "Сияющий",
            color: "#00FFFF", // Циановый
            char: getChar('ITEM_GOLD'), // Или любой другой символ, например, '*'
            desc: "Древний артефакт, способный разрушить чары Черного Мага."
        },

        // В data.js, внутри массива UNIQUE_ITEM_TEMPLATES
        {
            id: "unique_armor_stone_boots",
            baseType: "armor",
            baseName: "Каменные Башмаки",
            uniquePrefix: "Древние",
            def: [1, 2],          // Минимальная защита
            color: "#808080",     // Серый каменный цвет
            char: getChar('ITEM_GREAVES'), // Используем спрайт наголенников
            desc: "Тяжелая обувь из зачарованного камня. Ловушки под ногами не причиняют вреда."
        }
    ];

    // Не забудьте добавить UNIQUE_ITEM_TEMPLATES в return модуля DataModule:
    // return { ADJECTIVE_TIERS, ENEMY_TYPES, ITEM_TYPES, UNIQUE_ITEM_TEMPLATES, MAP_WIDTH, MAP_HEIGHT };

    
    const MAP_WIDTH = 100;
    const MAP_HEIGHT = 100;

    return {
        ADJECTIVE_TIERS, // <--- ВАЖНО: Экспортируем новый объект
        ENEMY_TYPES,
        ITEM_TYPES,
        UNIQUE_ITEM_TEMPLATES,
        MAP_WIDTH,
        MAP_HEIGHT
    };
})();
