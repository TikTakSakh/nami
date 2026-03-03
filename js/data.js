/* =========================================
   NAMI BAR — MENU DATA
   ========================================= */

// ── КУХНЯ ──
const kitchenData = {
    sushi: {
        title: 'СУШИ',
        items: [
            { id: 's1', name: 'Лосось', weight: '25 г', price: '270 ₽' },
            { id: 's2', name: 'Угорь', weight: '25 г', price: '310 ₽' },
            { id: 's3', name: 'Гребешок', weight: '25 г', price: '280 ₽' },
            { id: 's4', name: 'Тунец', weight: '25 г', price: '250 ₽' }
        ]
    },
    sashimi: {
        title: 'САШИМИ',
        items: [
            { id: 'sa1', name: 'Лосось', weight: '50 г', price: '850 ₽' },
            { id: 'sa2', name: 'Угорь', weight: '50 г', price: '900 ₽' },
            { id: 'sa3', name: 'Гребешок', weight: '50 г', price: '900 ₽' },
            { id: 'sa4', name: 'Тунец', weight: '50 г', price: '900 ₽' }
        ]
    },
    rolls: {
        title: 'РОЛЛЫ',
        items: [
            { id: 'r1', name: 'Вулкан с лососем и гребешком', weight: '175 г', price: '1400 ₽' },
            { id: 'r2', name: 'Филадельфия', weight: '180 г', price: '1400 ₽' },
            { id: 'r3', name: 'Калифорния', weight: '155 г', price: '1100 ₽' },
            { id: 'r4', name: 'С лососем и авокадо', weight: '100 г', price: '950 ₽' },
            { id: 'r5', name: 'С гребешком и тайским манго', weight: '205 г', price: '1400 ₽' },
            { id: 'r6', name: 'Краб с угрём', weight: '195 г', price: '1400 ₽' }
        ]
    },
    soups: {
        title: 'СУПЫ',
        items: [
            { id: 'sp1', name: 'Мисо-суп Ким чи с лососем', weight: '450 г', price: '850 ₽' },
            { id: 'sp2', name: 'Том Ям с морепродуктами', weight: '450 г', price: '950 ₽' }
        ]
    },
    gyoza: {
        title: 'ГЁДЗА',
        items: [
            { id: 'g1', name: 'Гёдза с креветкой', weight: '300 г', price: '790 ₽' },
            { id: 'g2', name: 'Гёдза с палтусом', weight: '300 г', price: '1200 ₽' }
        ]
    },
    oysters: {
        title: 'УСТРИЦЫ',
        items: [
            { id: 'o1', name: 'Сахалинская устрица', weight: '', price: '550 ₽' },
            { id: 'o2', name: 'Принцесса Джоли', weight: '', price: '490 ₽' },
            { id: 'o3', name: 'Муроцу', weight: '', price: '790 ₽' }
        ]
    },
    desserts: {
        title: 'НА ДЕСЕРТ',
        items: [
            { id: 'd1', name: 'Сырное плато', weight: '300 г', price: '2500 ₽' },
            { id: 'd2', name: 'Фруктовое плато', weight: '1200 г', price: '4200 ₽' },
            { id: 'd3', name: 'Эклер ягодный с маскарпоне', weight: '100 г', price: '450 ₽' },
            { id: 'd4', name: 'Шоколадный тарт', weight: '100 г', price: '650 ₽' },
            { id: 'd5', name: 'Лимонный тарт', weight: '100 г', price: '450 ₽' }
        ]
    }
};

// ── БАР ──
const barData = {
    signatures: {
        title: 'SIGNATURES BY NAMI',
        items: [
            { id: 'b1', name: 'Nami Sunset', weight: '300 мл', price: '850 ₽' },
            { id: 'b2', name: 'Tokyo Mule', weight: '350 мл', price: '790 ₽' },
            { id: 'b3', name: 'Sakura Spritz', weight: '250 мл', price: '750 ₽' },
            { id: 'b4', name: 'Wasabi Sour', weight: '250 мл', price: '890 ₽' }
        ]
    },
    classic: {
        title: 'КЛАССИЧЕСКИЕ КОКТЕЙЛИ',
        items: [
            { id: 'b5', name: 'Old Fashioned', weight: '200 мл', price: '750 ₽' },
            { id: 'b6', name: 'Negroni', weight: '200 мл', price: '700 ₽' },
            { id: 'b7', name: 'Espresso Martini', weight: '200 мл', price: '750 ₽' },
            { id: 'b8', name: 'Aperol Spritz', weight: '300 мл', price: '650 ₽' }
        ]
    },
    shots: {
        title: 'ШОТЫ',
        items: [
            { id: 'b9', name: 'Камикадзе', weight: '50 мл', price: '350 ₽' },
            { id: 'b10', name: 'B-52', weight: '50 мл', price: '400 ₽' },
            { id: 'b11', name: 'Лимончелло', weight: '50 мл', price: '350 ₽' }
        ]
    },
    wine: {
        title: 'ВИНО',
        items: [
            { id: 'b12', name: 'Совиньон Блан', weight: '150 мл', price: '550 ₽' },
            { id: 'b13', name: 'Пино Нуар', weight: '150 мл', price: '650 ₽' },
            { id: 'b14', name: 'Просекко', weight: '150 мл', price: '500 ₽' }
        ]
    }
};

// ── КАЛЬЯН ──
const hookahData = {
    premium: {
        title: 'ПРЕМИУМ КАЛЬЯНЫ',
        items: [
            { id: 'h1', name: 'Nami Special Blend', weight: '', price: '2500 ₽' },
            { id: 'h2', name: 'Dark Side', weight: '', price: '2200 ₽' },
            { id: 'h3', name: 'Tangiers Noir', weight: '', price: '2800 ₽' }
        ]
    },
    classic_hookah: {
        title: 'КЛАССИЧЕСКИЕ МИКСЫ',
        items: [
            { id: 'h4', name: 'Двойное яблоко', weight: '', price: '1800 ₽' },
            { id: 'h5', name: 'Виноград-мята', weight: '', price: '1800 ₽' },
            { id: 'h6', name: 'Персик-маракуйя', weight: '', price: '1900 ₽' },
            { id: 'h7', name: 'Ягодный микс', weight: '', price: '1900 ₽' }
        ]
    },
    extras: {
        title: 'ДОПОЛНЕНИЯ',
        items: [
            { id: 'h8', name: 'Замена чаши', weight: '', price: '500 ₽' },
            { id: 'h9', name: 'Фрукт на чаше', weight: '', price: '700 ₽' },
            { id: 'h10', name: 'Лёд в колбу', weight: '', price: '200 ₽' }
        ]
    }
};

// ── MAPPING: tab name → data object & hero title ──
const tabConfig = {
    kitchen: { data: kitchenData, heroTitle: 'МЕНЮ КУХНИ' },
    bar: { data: barData, heroTitle: 'БАРНАЯ КАРТА' },
    hookah: { data: hookahData, heroTitle: 'КАЛЬЯН' }
};

// Legacy alias
const menuData = kitchenData;
