import { MenuItem, Restaurant, Voucher, Order } from './types';
// @ts-ignore
import mcFlurryKitKatImg from './assets/images/regenerated_image_1780466827520.avif';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Біг Мак®',
    description: 'Два біфштекси з 100% яловичини, сир, цибуля, мариновані огірки, салат Айсберг та спеціальний соус Мак® на булочці з кунжутом.',
    fullDescription: 'Легендарний Біг Мак® - це два соковиті біфштекси з 100% яловичини, що обсмажуються без додавання олії, ніжний скибочка сиру Чеддер, свіжа цибуля, пікантні мариновані огірки, хрусткий салат Айсберг та наш фірмовий спеціальний соус Мак®, і все це на м\'якій карамелізованій булочці з кунжутом.',
    price: 115,
    category: 'Бургери',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 503,
    weight: '208 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm2',
    name: 'Дабл Чізбургер',
    description: 'Два біфштекси з 100% яловичини, два шматочки сиру Чеддер, цибуля, гірчиця, кетчуп та мариновані огірки.',
    fullDescription: 'Дабл Чізбургер - це класика у подвійному розмірі. Два рублених біфштекси з натуральної 100% яловичини, два шматочки сиру Чеддер, цибуля, гірчиця, кетчуп та мариновані огірки на карамелізованій булочці.',
    price: 95,
    category: 'Бургери',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 438,
    weight: '169 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm3',
    name: 'МакЧікен®',
    description: 'Куряча котлета, салат Айсберг та соус МакЧікен® на булочці з кунжутом.',
    fullDescription: 'МакЧікен® — це соковита куряча котлета в хрусткій паніровці, свіжий нарізаний салат Айсберг і ніжний пікантний соус МакЧікен® на булочці з кунжутом.',
    price: 105,
    category: 'Курка',
    imageUrl: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 395,
    weight: '165 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm4',
    name: 'Чікен МакНагетс® 9 шт.',
    description: 'Соковите куряче м\'ясо в хрусткій паніровці.',
    fullDescription: 'Чікен МакНагетс® - це шматочки соковитого курячого філе у хрусткій пікантній паніровці. Найкраще смакують з улюбленими соусами.',
    price: 125,
    category: 'Курка',
    imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 402,
    weight: '150 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm5',
    name: 'Картопля Фрі Велика',
    description: 'Золотиста, хрустка та гаряча картопля фрі.',
    fullDescription: 'Легендарна картопля фрі, обсмажена в суміші рослинних олій до золотистого кольору. Хрустка зовні, м\'яка зсередини.',
    price: 75,
    category: 'Картопля',
    imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 434,
    weight: '150 г',
    deliveryTime: '15-20 хв'
  },
  {
    id: 'm6',
    name: 'Кока-Кола 0.5л',
    description: 'Охолоджуючий газований напій.',
    fullDescription: 'Освіжаючий безалкогольний сильногазований напій з льодом. Ідеально доповнює будь-яке замовлення.',
    price: 45,
    category: 'Напої',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 210,
    weight: '500 мл',
    deliveryTime: '10-15 хв'
  },
  {
    id: 'm7',
    name: 'МакФлуррі® Кіт Кат',
    description: 'Морозиво з хрусткими шматочками Кіт Кат.',
    fullDescription: 'Чудовий десерт! Ніжне м\'яке морозиво, збите з хрусткими шматочками шоколадного батончика Кіт Кат та солодким топінгом.',
    price: 85,
    category: 'Десерти',
    imageUrl: mcFlurryKitKatImg,
    calories: 420,
    weight: '180 г',
    deliveryTime: '10-15 хв'
  },
  {
    id: 'm8',
    name: 'Біг Мак® Меню',
    description: 'Біг Мак, середня порція картоплі фрі, середній напій на вибір.',
    fullDescription: 'Ідеальне комбо для справжнього задоволення: ваш улюблений бургер Біг Мак®, середня золотиста картопля фрі та прохолоджуючий напій об\'ємом 0.4л.',
    price: 210,
    category: 'Меню',
    imageUrl: 'https://images.unsplash.com/photo-1603064752734-4c48eff53d05?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 1050,
    weight: 'Комбо',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm9',
    name: 'Роял Чізбургер',
    description: 'Великий соковитий біфштекс із яловичини, два шматочки сиру Чеддер, мариновані огірочки, цибуля, гірчиця та кетчуп.',
    fullDescription: 'Роял Чізбургер створений для любителів великих бургерів. Справжній великий біфштекс із добірної яловичини, що обсмажується на грилі, два танучих слайси Чеддер, свіжий лук, хрумкі огірочки на підсмаженій булочці з кунжутом.',
    price: 135,
    category: 'Бургери',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 512,
    weight: '195 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm10',
    name: 'Біг Тейсті®',
    description: 'Величезний біфштекс із яловичини, свіжий томат, хрусткий салат Айсберг, плавлений сир Емменталь та легендарний соус із димком.',
    fullDescription: 'Біг Тейсті® — це по-справжньому королівський смак! Дуже великий біфштекс із 100% натуральної яловичини, три шматочки ніжного сиру Емменталь, свіжі томати, салат Айсберг, цибуля та фірмовий пікантний соус Біг Тейсті® з ароматом натурального серпанку.',
    price: 185,
    category: 'Бургери',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 828,
    weight: '345 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm11',
    name: 'МакМаффін® з яйцем та беконом',
    description: 'Гаряча англійська булочка з яйцем, підсмаженим беконом та сиром Чеддер.',
    fullDescription: 'Справжній ранковий заряд бадьорості: підсмажений на грилі макмуффін (англійська маффін-булочка), кругле добірне яйце, хрумкий бекон преміум якості та скибочка плавленого сиру Чеддер.',
    price: 90,
    category: 'Новинки',
    imageUrl: 'https://images.unsplash.com/photo-1541276020583-3fca910906c6?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 348,
    weight: '125 г',
    deliveryTime: '10-20 хв'
  },
  {
    id: 'm12',
    name: 'Чікен Рол®',
    description: 'Соковите куряче філе в паніровці, томати, салат та легкий майонезний соус, загорнуті у пшеничний лаваш.',
    fullDescription: 'Зручний та неймовірно смачний формат: дві гарячі криспі нагетси з курячого філе, скибочка стиглого томату, свіжий Айсберг і ніжний гірчично-майонезний соус, дбайливо загорнуті в м\'яку пшеничну тортилью.',
    price: 110,
    category: 'Курка',
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6518c4793fdf?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 415,
    weight: '185 г',
    deliveryTime: '15-25 хв'
  },
  {
    id: 'm13',
    name: 'Картопля по-селянськи',
    description: 'Великі скибочки картоплі у хрусткій паніровці з ароматними травами.',
    fullDescription: 'Ніжні всередині та золотисті зовні великі дольки стиглої картоплі, запечені у спеціальній суміші прянощів (орегано, кмин, часниковий пил) за традиційними селянськими рецептами. Ідеально з сирним соусом!',
    price: 80,
    category: 'Картопля',
    imageUrl: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 320,
    weight: '160 г',
    deliveryTime: '15-20 хв'
  },
  {
    id: 'm14',
    name: 'Соус Сирний',
    description: 'Ніжний та густий соус із вираженим сирним смаком Чеддера.',
    fullDescription: 'Королівський фірмовий соус McDonald\'s! Оксамитовий насичений смак розплавленого Чеддера, що бездоганно підкреслює смак картоплі фрі, картоплі по-селянськи або хрустких нагетсів.',
    price: 15,
    category: 'Картопля',
    imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 85,
    weight: '25 г',
    deliveryTime: '10-15 хв'
  },
  {
    id: 'm15',
    name: 'Капучино Великий',
    description: 'Ароматне свіжозварене еспресо з додаванням пишної молочної пінки.',
    fullDescription: 'Для нашого капучино ми використовуємо винятково свіжозмелені кавові зерна 100% арабіки середнього обсмаження, поєднані з гарячим фермерським збитим молоком, що утворює товстий шар оксамитової пінки.',
    price: 65,
    category: 'Напої',
    imageUrl: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 120,
    weight: '400 мл',
    deliveryTime: '10-15 хв'
  },
  {
    id: 'm16',
    name: 'Сік Апельсиновий',
    description: '100% натуральний апельсиновий сік прямого віджиму.',
    fullDescription: 'Освіжаючий, багатий вітаміном C холодний сік без додавання цукру чи консервантів — чудове джерело літньої прохолоди.',
    price: 55,
    category: 'Напої',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 165,
    weight: '400 мл',
    deliveryTime: '10-15 хв'
  },
  {
    id: 'm17',
    name: 'Шоколадний Шейк',
    description: 'Густий молочний коктейль із вираженим смаком натурального какао.',
    fullDescription: 'Густий, холодний та неймовірно повітряний десертний напій. Виготовлений на основі добірного незбираного молока та заправлений фірмовим шоколадним сиропом.',
    price: 75,
    category: 'Десерти',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 380,
    weight: '300 мл',
    deliveryTime: '10-15 хв'
  },
  {
    id: 'm18',
    name: 'Вишневий Пиріг',
    description: 'Хрусткий запечений пиріжок з гарячою вишневою начинкою всередині.',
    fullDescription: 'Класичний хрусткий пиріг у листковому підсмаженому карамелізованому тісті, наповненому ароматною цільною вишнею, що подається гарячим.',
    price: 60,
    category: 'Десерти',
    imageUrl: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400&h=300',
    calories: 255,
    weight: '80 г',
    deliveryTime: '10-15 хв'
  }
];

export interface MerchItem {
  id: string;
  nameUa: string;
  nameEn: string;
  price: number;
  descriptionUa: string;
  descriptionEn: string;
  imageUrl: string;
  sizes: string[];
  stock: number;
}

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: 'mc1',
    nameUa: 'Фірмовий Худі McDonald\'s Yellow',
    nameEn: 'Signature McDonald\'s Yellow Hoodie',
    price: 890,
    descriptionUa: 'Плюшевий та супер-комфортний худі з вишивкою у формі золотих арок. Лимитована серія для справжніх фанатів.',
    descriptionEn: 'Plush and cozy heavyweight hoodie featuring embroidered golden arches. Limited edition streetwear piece for true fans.',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 12
  },
  {
    id: 'mc2',
    nameUa: 'Шкарпетки "Легендарна Фрі"',
    nameEn: 'Legendary Fries Crew Socks',
    price: 165,
    descriptionUa: 'М\'які бавовняні шкарпетки яскраво-червоного кольору з веселим патерном гарячої картоплі фрі.',
    descriptionEn: 'Premium cotton ribbed socks in iconic red, decorated with an all-over classic french fries pattern.',
    imageUrl: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&q=80&w=400',
    sizes: ['36-40', '41-45'],
    stock: 45
  },
  {
    id: 'mc3',
    nameUa: 'Кепка-Тракер "Golden Arches"',
    nameEn: 'Golden Arches Trucker Cap',
    price: 320,
    descriptionUa: 'Ретро-кепка з вишитими золотими арками та сітчастою панеллю на потилиці для вентиляції.',
    descriptionEn: 'Vintage-styled red and white trucker cap featuring contrast yellow embroidery and adjustable snapback closure.',
    imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=400',
    sizes: ['One Size'],
    stock: 22
  },
  {
    id: 'mc4',
    nameUa: 'Еко-Шоппер "Бавовняний Біг Мак"',
    nameEn: 'Canvas Big Mac Tote Bag',
    price: 210,
    descriptionUa: 'Міцна тканинна сумка-шоппер, виконана зі 100% органічної бавовни зі стильним ретро-малюнком бутерброда.',
    descriptionEn: 'Heavy duty, durable 100% cotton canvas shopper bag with dynamic mid-century retro flat Big Mac illustration.',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400',
    sizes: ['M'],
    stock: 50
  },
  {
    id: 'mc5',
    nameUa: 'Металева Термокружка "М Клуб"',
    nameEn: 'M Club Insulated Travel Mug',
    price: 495,
    descriptionUa: 'Вакуумний стакан з нержавіючої сталі, що тримає каву або шейк ідеальної температури до 6 годин.',
    descriptionEn: 'Double-walled vacuum-insulated stainless steel steel tumbler keeping beverages at the dream temperature up to 6 hours.',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400',
    sizes: ['500 мл'],
    stock: 18
  }
];

export interface Vacancy {
  id: string;
  titleUa: string;
  titleEn: string;
  salary: string;
  typeUa: string;
  typeEn: string;
  locationUa: string;
  locationEn: string;
  descriptionUa: string;
  descriptionEn: string;
  requirementsUa: string[];
  requirementsEn: string[];
}

export const VACANCIES: Vacancy[] = [
  {
    id: 'vaca1',
    titleUa: 'Член бригади ресторану (Crew Member)',
    titleEn: 'Restaurant Crew Member',
    salary: '18,500 – 23,000 ₴',
    typeUa: 'Часткова або повна зайнятість',
    typeEn: 'Part-time or Full-time',
    locationUa: 'Усі ресторани Києва та міст-супутників',
    locationEn: 'All Kyiv locations and surrounding suburbs',
    descriptionUa: 'Проста та динамічна робота: прийом замовлень на касі, приготування бургерів на кухні, збірка комбо-меню або підтримання затишку в залі ресторану. Навчаємо абсолютно всьому!',
    descriptionEn: 'Dynamic day-to-day operations: welcoming guests, checking out orders, frying burgers on our state-of-the-art griddles, building combo meals, and keeping restaurant pristine. No experience needed!',
    requirementsUa: [
      'Готовність працювати в команді',
      'Енергійність та усміхненість',
      'Бажання розвитку та кар\'єрного зростання'
    ],
    requirementsEn: [
      'Positive teamwork attitude',
      'High level of communication skills and friendliness',
      'Desire to build a robust management career path'
    ]
  },
  {
    id: 'vaca2',
    titleUa: 'Кур\'єр з власним авто / електроскутером',
    titleEn: 'McDelivery Courier (Car/Bike)',
    salary: '25,000 – 45,000 ₴',
    typeUa: 'Гнучкий графік / Погодинна оплата',
    typeEn: 'Flexible schedule / Gig delivery',
    locationUa: 'По районах міста на ваш вибір',
    locationEn: 'Kyiv districts by client choice',
    descriptionUa: 'Доставка гарячих бургерів та хрусткої фрі мешканцям міста з найближчого ресторану. Швидкі виплати щотижня, компенсація амортизації палива!',
    descriptionEn: 'Deliver hot crispy burgers, combos, and fresh desserts safely to local households. Generous weekly payouts, shift loyalty bonuses, and high gas expenses compensation.',
    requirementsUa: [
      'Наявність власного транспорту (авто, скутер, електровелосипед)',
      'Смартфон із GPS-навігацією та підключеним інтернетом',
      'Пунктуальність та акуратність при транспортуванні їжі'
    ],
    requirementsEn: [
      'Ownership of an operational vehicle (car, scooter, active e-bike)',
      'Modern smartphone with functional GPS routing app',
      'Strong safety mindset and punctuality'
    ]
  },
  {
    id: 'vaca3',
    titleUa: 'Менеджер-стажер (Trainee Restaurant Manager)',
    titleEn: 'Trainee Restaurant Manager',
    salary: '28,000 – 34,000 ₴',
    typeUa: 'Повна зайнятість (Офіційне працевлаштування)',
    typeEn: 'Full-time official contract',
    locationUa: 'Ресторани з високим темпом роботи',
    locationEn: 'High-volume central flagship outlets',
    descriptionUa: 'Інтенсивна програма підготовки лідерів: від управління касовою зміною до фінансового менеджменту закупками та запасами продуктів. Корпоративне медичне страхування та премії.',
    descriptionEn: 'Rapid training pathway to executive leadership: supervising cashier shifts, organizing stock supplies, managing employee schedules, and operating restaurant budgets. Premium medical insurance and quarterly bonuses.',
    requirementsUa: [
      'Вища або незакінчена вища освіта',
      'Лідерські якості, уміння мотивувати команду',
      'Аналітичні навички та відповідальність'
    ],
    requirementsEn: [
      'College degree or active university senior status',
      'Strong leadership qualities with excellent motivation skills',
      'Analytical approach and extreme integrity'
    ]
  }
];

export interface Achievement {
  id: string;
  titleUa: string;
  titleEn: string;
  descUa: string;
  descEn: string;
  iconType: 'order' | 'builder' | 'points' | 'game' | 'stars';
  pointsReward: number;
  conditionDescriptionUa: string;
  conditionDescriptionEn: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach1',
    titleUa: 'Перший Укус',
    titleEn: 'First Bite',
    descUa: 'Зробіть своє найперше замовлення в додатку',
    descEn: 'Successfully place your very first order in the app',
    iconType: 'order',
    pointsReward: 50,
    conditionDescriptionUa: '1 замовлення оформлено',
    conditionDescriptionEn: '1 order placed'
  },
  {
    id: 'ach2',
    titleUa: 'Конструкторський Геній',
    titleEn: 'Builder Maestro',
    descUa: 'Створіть свій дизайнерський кастомний бургер у нашому Онлайн Конструкторі',
    descEn: 'Design an original hand-crafted burger in the builder',
    iconType: 'builder',
    pointsReward: 75,
    conditionDescriptionUa: '1 кастомний бургер у кошику',
    conditionDescriptionEn: '1 customized burger made'
  },
  {
    id: 'ach3',
    titleUa: 'Мисливець за Очками',
    titleEn: 'Bonus Tycoon',
    descUa: 'Накопичте понад 500 бонусів на балансі віртуальної карти лояльності',
    descEn: 'Reach an active loyalty balance exceeding 500 points',
    iconType: 'points',
    pointsReward: 120,
    conditionDescriptionUa: 'У вас більше 500 бонусів',
    conditionDescriptionEn: 'Balance over 500 pts'
  },
  {
    id: 'ach4',
    titleUa: 'Запеклий Геймер',
    titleEn: 'Arcade Champion',
    descUa: 'Зіграйте у будь-яку з наших розважальних міні-ігор про McDonald\'s',
    descEn: 'Launch and complete any of our fast gaming simulator challenges',
    iconType: 'game',
    pointsReward: 60,
    conditionDescriptionUa: '1 зіграна міні-гра',
    conditionDescriptionEn: '1 mini-game session completed'
  },
  {
    id: 'ach5',
    titleUa: 'Критик Смаку',
    titleEn: 'Flavor Critic',
    descUa: 'Залиште свій перший детальний 5-зірковий відгук до замовлення на сторінці Профілю',
    descEn: 'Write your very first rating/feedback review on any completed order',
    iconType: 'stars',
    pointsReward: 40,
    conditionDescriptionUa: '1 відданий відгук із зірками',
    conditionDescriptionEn: '1 rating feedback left'
  }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Хрещатик, 19А',
    address: 'вул. Хрещатик, 19А, Київ',
    distance: '0.5 км',
    isOpen: true,
    closingTime: '23:00',
    position: { lat: 50.4485, lng: 30.5217 }
  },
  {
    id: 'r2',
    name: 'Майдан Незалежності',
    address: 'пл. Незалежності, 1, Київ',
    distance: '1.2 км',
    isOpen: true,
    closingTime: '22:30',
    position: { lat: 50.4504, lng: 30.5236 }
  },
  {
    id: 'r3',
    name: 'Центральний Вокзал',
    address: 'Вокзальна пл., 2, Київ',
    distance: '3.4 км',
    isOpen: true,
    closingTime: '00:00',
    position: { lat: 50.4411, lng: 30.4893 }
  },
  {
    id: 'r4',
    name: 'ТРЦ Ocean Plaza',
    address: 'вул. Антоновича, 176, Київ',
    distance: '4.8 км',
    isOpen: false,
    closingTime: '21:00',
    position: { lat: 50.4123, lng: 30.5231 }
  },
  {
    id: 'r5',
    name: 'Позняки',
    address: 'пр-т Миколи Бажана, 8, Київ',
    distance: '10.5 км',
    isOpen: true,
    closingTime: '23:00',
    position: { lat: 50.3989, lng: 30.6393 }
  }
];

export const VOUCHERS: Voucher[] = [
  {
    id: 'v1',
    title: 'Знижка -20% на Біг Мак Меню',
    description: 'Використай цей ваучер та отримай улюблене меню дешевше.',
    discount: 20,
    code: 'BIGMAC20',
    validUntil: '30.06.2026',
    imageUrl: 'https://images.unsplash.com/photo-1594212691516-0498762acdc2?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'v2',
    title: 'Безкоштовний напій',
    description: 'Отримай безкоштовний напій 0.5л при замовленні від 200 грн.',
    discount: 100,
    code: 'FREEDRINK',
    validUntil: '15.07.2026',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=300'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    date: '2023-05-10T14:30:00Z',
    total: 315,
    status: 'Доставлено',
    items: [
      { ...MENU_ITEMS[0], quantity: 2 },
      { ...MENU_ITEMS[6], quantity: 1 }
    ],
    deliveryDetails: {
      type: 'delivery',
      city: 'Київ',
      street: 'пр-т Перемоги',
      building: '35',
      apartment: '142',
      entrance: '3',
      floor: '9',
      intercom: '142К',
      recipientName: 'Олександр Петренко',
      recipientPhone: '+38 (050) 123 45 67',
      notes: 'Будь ласка, залиште замовлення біля дверей.'
    }
  },
  {
    id: 'ORD-002',
    date: '2023-05-22T18:45:00Z',
    total: 210,
    status: 'Доставлено',
    items: [
      { ...MENU_ITEMS[7], quantity: 1 }
    ],
    deliveryDetails: {
      type: 'pickup',
      city: '',
      street: '',
      building: '',
      recipientName: 'Олександр Петренко',
      recipientPhone: '+38 (050) 123 45 67',
      restaurantId: 'r1',
      restaurantName: 'Хрещатик, 19А'
    }
  }
];
