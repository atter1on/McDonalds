export interface TranslationSet {
  navHome: string;
  navMenu: string;
  navVouchers: string;
  navRestaurants: string;
  navLoyalty: string;
  navProfile: string;
  navCart: string;
  
  // Home / Hero
  heroTitle: string;
  heroSub: string;
  heroBtnMenu: string;
  heroBtnFind: string;
  
  // Categories
  catAll: string;
  catNew: string;
  catBurgers: string;
  catMenu: string;
  catChicken: string;
  catFries: string;
  catDrinks: string;
  catDesserts: string;
  
  // Menu
  menuTitle: string;
  menuCartBtn: string;
  menuDetailsTitle: string;
  menuClose: string;
  menuCalories: string;
  menuWeight: string;
  menuDelivery: string;
  
  // Locator
  locTitle: string;
  locSearchPlaceholder: string;
  locOpen: string;
  locClosed: string;
  locTill: string;
  locShowMap: string;
  locDistance: string;
  
  // Vouchers
  vouchTitle: string;
  vouchSub: string;
  vouchCode: string;
  vouchCopy: string;
  vouchCopied: string;
  vouchValid: string;
  
  // Cart
  cartTitle: string;
  cartEmpty: string;
  cartTotal: string;
  cartCheckoutBtn: string;
  cartCurrency: string;
  
  // Loyalty
  loyTitle: string;
  loySub: string;
  loyCardLabel: string;
  loyPointsBalance: string;
  loyLevelSilver: string;
  loyLevelGold: string;
  loyEarnMsg: string;
  loyCatalogTitle: string;
  loyCatalogSub: string;
  loyCost: string;
  loyPoints: string;
  loyGetForPoints: string;
  loyNotEnoughPoints: string;
  loySuccessRedeem: string;
  loyHistoryTitle: string;
  loyHistoryEmpty: string;
  
  // Builder
  buildTitle: string;
  buildSub: string;
  buildNewTag: string;
  buildCardTitle: string;
  buildCardDesc: string;
  buildCardBtn: string;
  buildNamePlaceholder: string;
  buildBun: string;
  buildPatty: string;
  buildCheese: string;
  buildVeg: string;
  buildSauce: string;
  buildBtnAdd: string;
  buildTotal: string;
  buildReset: string;
  
  // FAQ
  faqTitle: string;
  faqSub: string;
}

export const translations: Record<'ua' | 'en', TranslationSet> = {
  ua: {
    navHome: 'Головна',
    navMenu: 'Меню',
    navVouchers: 'Ваучери',
    navRestaurants: 'Ресторани',
    navLoyalty: 'Бонуси',
    navProfile: 'Профіль',
    navCart: 'Кошик',
    
    heroTitle: 'Швидка доставка твоїх улюблених страв',
    heroSub: 'Свіжі та соковиті бургери, легендарна картопля фрі та ніжні десерти вже чекають на тебе. Замовляй онлайн!',
    heroBtnMenu: 'Дивитись Меню',
    heroBtnFind: 'Знайти Ресторан',
    
    catAll: 'Всі',
    catNew: 'Новинки',
    catBurgers: 'Бургери',
    catMenu: 'Меню',
    catChicken: 'Курка',
    catFries: 'Картопля',
    catDrinks: 'Напої',
    catDesserts: 'Десерти',
    
    menuTitle: 'Наше меню',
    menuCartBtn: 'В кошик',
    menuDetailsTitle: 'Деталі страви',
    menuClose: 'Закрити',
    menuCalories: 'Калорійність',
    menuWeight: 'Вага',
    menuDelivery: 'Доставка',
    
    locTitle: 'Знайди найближчий ресторан',
    locSearchPlaceholder: 'Введіть адресу або місто...',
    locOpen: 'Відчинено',
    locClosed: 'Зачинено',
    locTill: 'до',
    locShowMap: 'Показати на карті',
    locDistance: 'Відстань',
    
    vouchTitle: 'Персональні ваучери',
    vouchSub: 'Використовуйте ексклюзивні пропозиції та економте на замовленнях у додатку',
    vouchCode: 'Промокод',
    vouchCopy: 'Скопіювати',
    vouchCopied: 'Скопійовано!',
    vouchValid: 'Дійсний до',
    
    cartTitle: 'Ваш кошик',
    cartEmpty: 'Кошик порожній. Перейдіть до меню, щоб додати улюблені страви!',
    cartTotal: 'Всього до сплати',
    cartCheckoutBtn: 'Оформити замовлення',
    cartCurrency: '₴',
    
    loyTitle: 'Програма лояльності',
    loySub: 'Накопичуйте бонуси з кожним замовленням та обмінюйте їх на хрумкі нагороди',
    loyCardLabel: 'Ваша Віртуальна Картка',
    loyPointsBalance: 'Мій рахунок бонусів',
    loyLevelSilver: 'Срібний Рівень (10% кешбеку)',
    loyLevelGold: 'Золотий Рівень (15% кешбеку)',
    loyEarnMsg: 'Нараховуємо 1 бонус за кожну витрачену гривню.',
    loyCatalogTitle: 'Каталог Нагород',
    loyCatalogSub: 'Оберіть безкоштовну смакоту за накопичені бали',
    loyCost: 'Вартість',
    loyPoints: 'бонусів',
    loyGetForPoints: 'Отримати',
    loyNotEnoughPoints: 'Недостатньо бонусів',
    loySuccessRedeem: 'Нагороду додано в кошик за 0 ₴!',
    loyHistoryTitle: 'Історія транзакцій',
    loyHistoryEmpty: 'Ви ще не накопичували та не витрачали бонуси',
    
    buildTitle: 'Онлайн Конструктор',
    buildSub: 'Створи бургер своєї мрії. Обирай улюблені інгредієнти, комбінуй смаки!',
    buildNewTag: 'НОВИНКА',
    buildCardTitle: 'Твій власний бургер',
    buildCardDesc: 'Спроектуй індивідуальний шедевр! Обирай подвійні котлети, сири, овочі та фірмові соуси.',
    buildCardBtn: 'Користуватися Конструктором',
    buildNamePlaceholder: 'Дай назву своєму бургеру...',
    buildBun: 'Булочка',
    buildPatty: 'Котлета',
    buildCheese: 'Сир',
    buildVeg: 'Овочі та добавки',
    buildSauce: 'Соуси',
    buildBtnAdd: 'Скласти і додати в кошик',
    buildTotal: 'Загальна сума',
    buildReset: 'Скинути інгредієнти',
    
    faqTitle: 'Часті запитання (FAQ)',
    faqSub: 'Відповіді на популярні запитання про доставку, замовлення та бонусну систему'
  },
  en: {
    navHome: 'Home',
    navMenu: 'Menu',
    navVouchers: 'Vouchers',
    navRestaurants: 'Restaurants',
    navLoyalty: 'Rewards',
    navProfile: 'Profile',
    navCart: 'Cart',
    
    heroTitle: 'Fast Delivery of Your Favorite Food',
    heroSub: 'Fresh & juicy burgers, legendary french fries, and sweet desserts are waiting for you. Order online now!',
    heroBtnMenu: 'View Menu',
    heroBtnFind: 'Find Restaurant',
    
    catAll: 'All',
    catNew: 'New',
    catBurgers: 'Burgers',
    catMenu: 'Combos',
    catChicken: 'Chicken',
    catFries: 'Fries',
    catDrinks: 'Drinks',
    catDesserts: 'Desserts',
    
    menuTitle: 'Our Menu',
    menuCartBtn: 'Add to Cart',
    menuDetailsTitle: 'Item Details',
    menuClose: 'Close',
    menuCalories: 'Calories',
    menuWeight: 'Weight',
    menuDelivery: 'Delivery',
    
    locTitle: 'Find Nearest Restaurant',
    locSearchPlaceholder: 'Enter address or city...',
    locOpen: 'Open Now',
    locClosed: 'Closed',
    locTill: 'until',
    locShowMap: 'Show on Map',
    locDistance: 'Distance',
    
    vouchTitle: 'Personal Vouchers',
    vouchSub: 'Use exclusive deals and save on your orders in our app',
    vouchCode: 'Promo Code',
    vouchCopy: 'Copy',
    vouchCopied: 'Copied!',
    vouchValid: 'Valid until',
    
    cartTitle: 'Your Cart',
    cartEmpty: 'Your cart is empty. Go to the menu to add your favorite meals!',
    cartTotal: 'Total to pay',
    cartCheckoutBtn: 'Proceed to Checkout',
    cartCurrency: '₴',
    
    loyTitle: 'Loyalty Program',
    loySub: 'Earn points with every purchase and spend them on delicious rewards',
    loyCardLabel: 'Your Virtual Card',
    loyPointsBalance: 'My Rewards Balance',
    loyLevelSilver: 'Silver Level (10% cashback)',
    loyLevelGold: 'Gold Level (15% cashback)',
    loyEarnMsg: 'Get 1 bonus point for every 1 ₴ spent.',
    loyCatalogTitle: 'Rewards Catalog',
    loyCatalogSub: 'Select free meals in exchange for points',
    loyCost: 'Cost',
    loyPoints: 'points',
    loyGetForPoints: 'Claim Reward',
    loyNotEnoughPoints: 'Insufficient points',
    loySuccessRedeem: 'Reward added to your cart for 0 ₴!',
    loyHistoryTitle: 'Points History',
    loyHistoryEmpty: 'No transaction history yet',
    
    buildTitle: 'Online Burger Builder',
    buildSub: 'Build your dream burger. Choose your favorite ingredients and combine flavors!',
    buildNewTag: 'NEW',
    buildCardTitle: 'Your Custom Burger',
    buildCardDesc: 'Design your custom masterpiece! Select double patties, cheese, veggies, and signature sauces.',
    buildCardBtn: 'Launch Builder',
    buildNamePlaceholder: 'Name your burger...',
    buildBun: 'Bun',
    buildPatty: 'Patty',
    buildCheese: 'Cheese',
    buildVeg: 'Veggies & Extras',
    buildSauce: 'Sauces',
    buildBtnAdd: 'Add custom burger to Cart',
    buildTotal: 'Calculated Price',
    buildReset: 'Reset builder',
    
    faqTitle: 'Frequently Asked Questions (FAQ)',
    faqSub: 'Answers to popular questions about delivery, orders, and rewards program'
  }
};
