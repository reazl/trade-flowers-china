/**
 * Prototype fixtures for the China direction. Replace with existing platform APIs on transfer.
 * All prices and dates are demo values, not live data.
 */
/**
 * Images are real files under public/assets, so the prototype keeps working
 * outside the Lovable runtime. Point these at the platform's CDN on transfer.
 */
const IMG = {
  rare: "/assets/rare-01245.jpg",
  foliage: "/assets/foliage-01346.jpg",
  succulents: "/assets/succulents-05369.jpg",
  flowering: "/assets/flowering-01450.jpg",
  retail: "/assets/retail-01452.jpg",
  forms: "/assets/forms-02986.jpg",
};

export const SUPPLIER_ID = "cn:lihua";

export type ImageFit = { fit: "cover" | "contain"; position?: string };

export type Collection = {
  slug: string;
  title: string;
  description: string;
  coverSku: string;
  image: { src: string; width: number; height: number } & ImageFit;
  count: number;
};

export const collections: Collection[] = [
  { slug: "rare-collectible", title: "Редкие и коллекционные растения", description: "Необычные сорта и выразительная вариегатная листва", coverSku: "01245", count: 54,
    image: { src: IMG.rare, width: 380, height: 368, fit: "cover", position: "50% 45%" } },
  { slug: "decorative-foliage", title: "Декоративно-лиственные растения", description: "Разнообразие формы, текстуры и окраски листьев", coverSku: "01346", count: 264,
    image: { src: IMG.foliage, width: 309, height: 316, fit: "cover", position: "50% 30%" } },
  { slug: "cacti-succulents", title: "Кактусы и суккуленты", description: "Компактные растения и необычные фактуры", coverSku: "05369", count: 71,
    image: { src: IMG.succulents, width: 234, height: 239, fit: "cover", position: "50% 40%" } },
  { slug: "flowering", title: "Цветущие растения", description: "Растения с декоративным цветением", coverSku: "01450", count: 74,
    image: { src: IMG.flowering, width: 287, height: 309, fit: "contain" } },
  { slug: "retail-classics", title: "Классика для розницы", description: "Знакомые позиции для повседневного ассортимента", coverSku: "01452", count: 107,
    image: { src: IMG.retail, width: 275, height: 206, fit: "contain" } },
  { slug: "unusual-compositions", title: "Необычные формы и композиции", description: "Бонсай, силуэты и выразительные композиции", coverSku: "02986", count: 57,
    image: { src: IMG.forms, width: 319, height: 347, fit: "cover", position: "50% 35%" } },
];

export type BatchItem = {
  sku: string;
  name: string;
  boxes: number;
  plantsPerBox: number;
  /** Price per plant in RUB, delivery to our warehouse included. null = unknown. */
  pricePerPlant: number | null;
  meta: string;
  image: { src: string; width: number; height: number } & ImageFit;
};

export const sampleBatch: { supplierId: string; minBoxes: number; items: BatchItem[] } = {
  supplierId: SUPPLIER_ID,
  minBoxes: 3,
  items: [
    { sku: "01245", name: "Алоказия Фрайдек вариегатная", boxes: 1, plantsPerBox: 30, pricePerPlant: 450, meta: "Горшок 12 см · высота 25 см",
      image: { src: IMG.rare, width: 380, height: 368, fit: "cover", position: "50% 45%" } },
    { sku: "01346", name: "Аглаонема", boxes: 1, plantsPerBox: 50, pricePerPlant: 390, meta: "Горшок 9 см · высота 20 см",
      image: { src: IMG.foliage, width: 309, height: 316, fit: "cover", position: "50% 30%" } },
    { sku: "01452", name: "Фикус Шривериана", boxes: 1, plantsPerBox: 42, pricePerPlant: 250, meta: "Горшок 9 см · высота 18 см",
      image: { src: IMG.retail, width: 275, height: 206, fit: "contain" } },
  ],
};

export type ScheduleState = "open" | "closed_next_known" | "closed_next_unknown" | "missing" | "loading" | "error";

export const scheduleFixture = {
  timeZone: "Europe/Moscow",
  closesAt: "2026-12-22T18:00:00+03:00",
  nextOpensAt: "2027-01-12T09:00:00+03:00",
  initialState: "closed_next_unknown" as ScheduleState,
};

export const contacts = { email: "info@trade-flowers.ru", phone: "+7 (993) 353-20-59", phoneHref: "+79933532059" };

export const faqGroups: { title: string; items: { q: string; a: string }[] }[] = [
  { title: "Условия закупки", items: [
    { q: "Какой минимальный объём заказа?", a: "От 3 коробок в одном заказе. Можно выбрать три коробки одной позиции или сочетать несколько позиций." },
    { q: "Можно ли смешивать растения в одной коробке?", a: "В каждой коробке одна товарная позиция. Разные позиции можно сочетать между коробками. Количество растений в коробке указано у товара." },
    { q: "Для кого подходит закупка?", a: "Для магазинов растений, цветочных салонов, продавцов на маркетплейсах, коллекционных магазинов и садовых центров." },
  ]},
  { title: "Цены и оплата", items: [
    { q: "Цена указана за растение или коробку?", a: "Цена в каталоге указана за одно растение. Стоимость коробки зависит от количества растений в ней." },
    { q: "Что входит в цену?", a: "Доставка до нашего склада включена в цену растения. Детали получения со склада обсудите с менеджером." },
    { q: "Когда оплачивать заказ?", a: "После подтверждения наличия выбранных растений." },
  ]},
  { title: "Сроки и получение", items: [
    { q: "Сколько времени занимает поставка?", a: "В среднем 14 дней после оплаты до нашего склада. Это средний срок, а не гарантированная дата." },
    { q: "Можно ли посмотреть ассортимент вне периода приёма?", a: "Да, каталог можно изучить заранее. Ближайшие даты закупки уточняйте по графику или у менеджера." },
    { q: "Как уточнить состояние растений?", a: "Свяжитесь с менеджером и обсудите проверку растений и видеообзор партии. Вопросы по получению и качеству также решаются через менеджера." },
  ]},
];
