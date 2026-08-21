import type { LocalizedText } from "@/lib/i18n/locales";

export type Category = "men" | "boys" | "accessories";

export type Badge = "new" | "bestseller" | "limited";

export interface ProductImage {
  src: string;
  alt: LocalizedText;
}

export interface ProductColor {
  name: LocalizedText;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  category: Category;
  subcategory: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  details: LocalizedText[];
  care: LocalizedText;
  priceUSD: number;
  compareAtUSD?: number;
  images: ProductImage[];
  colors?: ProductColor[];
  sizes: string[];
  badge?: Badge;
  rating: number;
  reviewCount: number;
  /** Slug of the matching junior/adult piece, for the "father & son" pairing feature. */
  pairsWith?: string;
}

const img = (id: string, alt: LocalizedText, params = "w=1200&q=80&auto=format&fit=crop"): ProductImage => ({
  src: `https://images.unsplash.com/photo-${id}?${params}`,
  alt,
});

export const SUBCATEGORY_LABELS: Record<string, LocalizedText> = {
  outerwear: { en: "Outerwear", ru: "Верхняя одежда", uk: "Верхній одяг" },
  tees: { en: "Tees", ru: "Футболки", uk: "Футболки" },
  knitwear: { en: "Knitwear", ru: "Трикотаж", uk: "Трикотаж" },
  denim: { en: "Denim", ru: "Джинсы", uk: "Джинси" },
  footwear: { en: "Footwear", ru: "Обувь", uk: "Взуття" },
  headwear: { en: "Headwear", ru: "Головные уборы", uk: "Головні убори" },
  neckwear: { en: "Ties", ru: "Галстуки", uk: "Краватки" },
  watches: { en: "Watches", ru: "Часы", uk: "Годинники" },
};

export const CATEGORY_LABELS: Record<Category, LocalizedText> = {
  men: { en: "Men", ru: "Мужчинам", uk: "Чоловікам" },
  boys: { en: "Boys", ru: "Мальчикам", uk: "Хлопчикам" },
  accessories: { en: "Accessories", ru: "Аксессуары", uk: "Аксесуари" },
};

const MEN_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const BOYS_SIZES = ["4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"];

export const PRODUCTS: Product[] = [
  {
    id: "p01",
    slug: "ridgeline-bomber-jacket",
    sku: "CLT-OW-101",
    category: "men",
    subcategory: "outerwear",
    name: { en: "Ridgeline Bomber Jacket", ru: "Бомбер Ridgeline", uk: "Бомбер Ridgeline" },
    tagline: {
      en: "Weather-resistant shell, quilted lining",
      ru: "Влагостойкая ткань, стёганая подкладка",
      uk: "Вологостійка тканина, стьобана підкладка",
    },
    description: {
      en: "A close-cut bomber in a rust micro-twill shell, built for the commute and the campfire alike. Ribbed cuffs and hem lock in warmth without adding bulk.",
      ru: "Приталенный бомбер из микротвила цвета ржавчины — для города и вылазок на природу. Резинка на манжетах и подоле удерживает тепло, не утяжеляя силуэт.",
      uk: "Приталений бомбер із мікротвілу кольору іржі — для міста й вилазок на природу. Резинка на манжетах та підолі утримує тепло, не обтяжуючи силует.",
    },
    details: [
      { en: "Water-resistant micro-twill shell", ru: "Влагостойкий микротвил", uk: "Вологостійкий мікротвіл" },
      { en: "Quilted recycled-poly lining", ru: "Стёганая подкладка из переработанного полиэстера", uk: "Стьобана підкладка з переробленого поліестеру" },
      { en: "Interior security pocket", ru: "Внутренний потайной карман", uk: "Внутрішня потайна кишеня" },
    ],
    care: { en: "Machine wash cold, hang dry.", ru: "Машинная стирка в холодной воде, сушить в подвешенном виде.", uk: "Машинне прання в холодній воді, сушити у підвішеному вигляді." },
    priceUSD: 228,
    compareAtUSD: 268,
    images: [img("1591047139829-d91aecb6caea", { en: "Rust bomber jacket on a hanger", ru: "Бомбер цвета ржавчины на вешалке", uk: "Бомбер кольору іржі на вішалці" })],
    colors: [{ name: { en: "Rust", ru: "Ржавчина", uk: "Іржа" }, hex: "#a85a34" }],
    sizes: MEN_SIZES,
    badge: "bestseller",
    rating: 4.8,
    reviewCount: 214,
  },
  {
    id: "p02",
    slug: "foreman-leather-jacket",
    sku: "CLT-OW-102",
    category: "men",
    subcategory: "outerwear",
    name: { en: "Foreman Moto Jacket", ru: "Косуха Foreman", uk: "Косуха Foreman" },
    tagline: { en: "Full-grain leather, asymmetric zip", ru: "Гладкая кожа, асимметричная молния", uk: "Гладка шкіра, асиметрична блискавка" },
    description: {
      en: "Full-grain leather with a broken-in feel from the first wear. Cut for layering over a shirt without losing its shape.",
      ru: "Кожа полного цикла дубления, которая садится по фигуре с первой носки. Крой позволяет надевать поверх рубашки, не теряя форму.",
      uk: "Шкіра повного циклу дублення, яка сідає по фігурі з першого носіння. Крій дозволяє надягати поверх сорочки, не втрачаючи форму.",
    },
    details: [
      { en: "Full-grain cowhide leather", ru: "Кожа коровы полного цикла дубления", uk: "Шкіра корови повного циклу дублення" },
      { en: "YKK zips throughout", ru: "Молнии YKK по всему изделию", uk: "Блискавки YKK по всьому виробу" },
      { en: "Quilted shoulder panels", ru: "Стёганые вставки на плечах", uk: "Стьобані вставки на плечах" },
    ],
    care: { en: "Wipe clean, leather-condition twice a year.", ru: "Протирать влажной тканью, обрабатывать кремом для кожи дважды в год.", uk: "Протирати вологою тканиною, обробляти кремом для шкіри двічі на рік." },
    priceUSD: 340,
    images: [img("1487222477894-8943e31ef7b2", { en: "Man wearing a brown leather moto jacket", ru: "Мужчина в коричневой кожаной косухе", uk: "Чоловік у коричневій шкіряній косусі" })],
    colors: [{ name: { en: "Cognac", ru: "Коньячный", uk: "Коньячний" }, hex: "#8a5334" }],
    sizes: MEN_SIZES,
    rating: 4.9,
    reviewCount: 88,
  },
  {
    id: "p03",
    slug: "rearguard-leather-jacket",
    sku: "CLT-OW-103",
    category: "men",
    subcategory: "outerwear",
    name: { en: "Rearguard Leather Jacket", ru: "Куртка Rearguard", uk: "Куртка Rearguard" },
    tagline: { en: "Matte black, minimal hardware", ru: "Матовый чёрный, минимум фурнитуры", uk: "Матовий чорний, мінімум фурнітури" },
    description: {
      en: "A pared-back moto silhouette in matte black lambskin, with hardware kept quiet so the cut does the talking.",
      ru: "Лаконичный силуэт косухи из матовой овечьей кожи чёрного цвета — фурнитура сведена к минимуму, чтобы говорил крой.",
      uk: "Лаконічний силует косухи з матової овечої шкіри чорного кольору — фурнітура зведена до мінімуму, щоб говорив крій.",
    },
    details: [
      { en: "Matte lambskin leather", ru: "Матовая овечья кожа", uk: "Матова овеча шкіра" },
      { en: "Satin viscose lining", ru: "Атласная вискозная подкладка", uk: "Атласна віскозна підкладка" },
      { en: "Hidden snap placket", ru: "Скрытая планка на кнопках", uk: "Прихована планка на кнопках" },
    ],
    care: { en: "Professional leather clean only.", ru: "Только профессиональная химчистка для кожи.", uk: "Тільки професійне чищення для шкіри." },
    priceUSD: 360,
    images: [img("1551028719-00167b16eac5", { en: "Black leather jacket laid flat on a bed", ru: "Чёрная кожаная куртка на кровати", uk: "Чорна шкіряна куртка на ліжку" })],
    colors: [{ name: { en: "Black", ru: "Чёрный", uk: "Чорний" }, hex: "#1a1a1a" }],
    sizes: MEN_SIZES,
    rating: 4.7,
    reviewCount: 51,
  },
  {
    id: "p04",
    slug: "anchor-denim-jacket",
    sku: "CLT-OW-104",
    category: "men",
    subcategory: "outerwear",
    name: { en: "Anchor Denim Jacket", ru: "Джинсовая куртка Anchor", uk: "Джинсова куртка Anchor" },
    tagline: { en: "Rigid selvedge, fades with wear", ru: "Плотный селвидж, выгорает со временем", uk: "Щільний селвідж, вигорає з часом" },
    description: {
      en: "Rigid selvedge denim that softens and fades to a story only you'll wear. A wardrobe constant, one wash at a time.",
      ru: "Плотный селвидж-деним, который со временем становится мягче и обретает уникальные потёртости. Базовая вещь на годы вперёд.",
      uk: "Щільний селвідж-денім, який з часом стає м'якшим і набуває унікальних потертостей. Базова річ на роки наперед.",
    },
    details: [
      { en: "13.5oz rigid selvedge denim", ru: "Плотный селвидж-деним 13.5 унций", uk: "Щільний селвідж-денім 13.5 унцій" },
      { en: "Corozo button closure", ru: "Пуговицы из корозо", uk: "Ґудзики з корозо" },
      { en: "Chest and hand pockets", ru: "Нагрудные и боковые карманы", uk: "Нагрудні та бокові кишені" },
    ],
    care: { en: "Wash inside-out, cold, sparingly.", ru: "Стирать вывернутым наизнанку, в холодной воде, редко.", uk: "Прати виверненим навиворіт, у холодній воді, рідко." },
    priceUSD: 198,
    images: [
      img("1516257984-b1b4d707412e", { en: "Man wearing a denim jacket on a rooftop", ru: "Мужчина в джинсовой куртке на крыше", uk: "Чоловік у джинсовій куртці на даху" }),
    ],
    colors: [{ name: { en: "Indigo", ru: "Индиго", uk: "Індиго" }, hex: "#3b4a63" }],
    sizes: MEN_SIZES,
    rating: 4.6,
    reviewCount: 132,
  },
  {
    id: "p05",
    slug: "foundry-graphic-tee",
    sku: "CLT-TE-105",
    category: "men",
    subcategory: "tees",
    name: { en: "Foundry Graphic Tee", ru: "Футболка с принтом Foundry", uk: "Футболка з принтом Foundry" },
    tagline: { en: "Heavyweight cotton, screen print", ru: "Плотный хлопок, шелкография", uk: "Щільна бавовна, шовкографія" },
    description: {
      en: "A boxy, heavyweight tee in 100% combed cotton, hand screen-printed with the house mark. Holds its shape wash after wash.",
      ru: "Свободная плотная футболка из 100% чёсаного хлопка с фирменным принтом, нанесённым шелкографией вручную. Держит форму после многих стирок.",
      uk: "Вільна щільна футболка зі 100% гребінної бавовни з фірмовим принтом, нанесеним шовкографією вручну. Тримає форму після багатьох прань.",
    },
    details: [
      { en: "220gsm combed cotton", ru: "Чёсаный хлопок плотностью 220 г/м²", uk: "Гребінна бавовна щільністю 220 г/м²" },
      { en: "Hand screen-printed graphic", ru: "Принт нанесён шелкографией вручную", uk: "Принт нанесено шовкографією вручну" },
      { en: "Boxy, relaxed fit", ru: "Свободный прямой крой", uk: "Вільний прямий крій" },
    ],
    care: { en: "Machine wash cold, inside-out.", ru: "Машинная стирка в холодной воде, вывернув наизнанку.", uk: "Машинне прання в холодній воді, вивернувши навиворіт." },
    priceUSD: 42,
    images: [img("1445205170230-053b83016050", { en: "Man wearing a black graphic tee", ru: "Мужчина в чёрной футболке с принтом", uk: "Чоловік у чорній футболці з принтом" })],
    colors: [{ name: { en: "Black", ru: "Чёрный", uk: "Чорний" }, hex: "#111111" }],
    sizes: MEN_SIZES,
    rating: 4.5,
    reviewCount: 176,
  },
  {
    id: "p06",
    slug: "standard-crew-tee",
    sku: "CLT-TE-106",
    category: "men",
    subcategory: "tees",
    name: { en: "Standard Crew Tee", ru: "Базовая футболка Standard", uk: "Базова футболка Standard" },
    tagline: { en: "The one tee to build a wardrobe on", ru: "Та самая база для гардероба", uk: "Та сама база для гардероба" },
    description: {
      en: "No logo, no fuss — a mid-weight crew tee cut for a clean line under a jacket or worn alone.",
      ru: "Без логотипов и лишних деталей — футболка средней плотности с чистым силуэтом, которую можно носить под курткой или отдельно.",
      uk: "Без логотипів і зайвих деталей — футболка середньої щільності з чистим силуетом, яку можна носити під курткою або окремо.",
    },
    details: [
      { en: "180gsm Pima cotton", ru: "Хлопок Пима плотностью 180 г/м²", uk: "Бавовна Піма щільністю 180 г/м²" },
      { en: "Reinforced collar seam", ru: "Усиленный шов горловины", uk: "Посилений шов горловини" },
      { en: "Sold individually", ru: "Продаётся поштучно", uk: "Продається поштучно" },
    ],
    care: { en: "Machine wash cold.", ru: "Машинная стирка в холодной воде.", uk: "Машинне прання в холодній воді." },
    priceUSD: 32,
    images: [img("1521572163474-6864f9cf17ab", { en: "Man wearing a plain white tee", ru: "Мужчина в белой однотонной футболке", uk: "Чоловік у білій однотонній футболці" })],
    colors: [
      { name: { en: "White", ru: "Белый", uk: "Білий" }, hex: "#f2ede6" },
      { name: { en: "Black", ru: "Чёрный", uk: "Чорний" }, hex: "#141414" },
      { name: { en: "Olive", ru: "Оливковый", uk: "Оливковий" }, hex: "#5c5f45" },
    ],
    sizes: MEN_SIZES,
    rating: 4.7,
    reviewCount: 301,
  },
  {
    id: "p07",
    slug: "signal-badge-tee",
    sku: "CLT-TE-107",
    category: "men",
    subcategory: "tees",
    name: { en: "Signal Badge Tee", ru: "Футболка Signal Badge", uk: "Футболка Signal Badge" },
    tagline: { en: "Embroidered chest badge", ru: "Вышитый нагрудный шеврон", uk: "Вишитий нагрудний шеврон" },
    description: {
      en: "A quiet chest badge, embroidered not printed, on heavyweight black cotton. Comes in a matching junior cut — see Junior Signal Tee.",
      ru: "Сдержанный вышитый (не печатный) шеврон на груди плотной чёрной футболки. Есть парная детская версия — Junior Signal Tee.",
      uk: "Стриманий вишитий (не друкований) шеврон на грудях щільної чорної футболки. Є парна дитяча версія — Junior Signal Tee.",
    },
    details: [
      { en: "Embroidered chest badge", ru: "Вышитый нагрудный шеврон", uk: "Вишитий нагрудний шеврон" },
      { en: "210gsm cotton jersey", ru: "Хлопковый трикотаж 210 г/м²", uk: "Бавовняний трикотаж 210 г/м²" },
      { en: "Matches Junior Signal Tee", ru: "Есть парная версия Junior Signal Tee", uk: "Є парна версія Junior Signal Tee" },
    ],
    care: { en: "Machine wash cold, inside-out.", ru: "Машинная стирка в холодной воде, вывернув наизнанку.", uk: "Машинне прання в холодній воді, вивернувши навиворіт." },
    priceUSD: 38,
    images: [img("1618354691373-d851c5c3a990", { en: "Black tee with an embroidered badge on a hanger", ru: "Чёрная футболка с вышитым шевроном на вешалке", uk: "Чорна футболка з вишитим шевроном на вішалці" })],
    colors: [{ name: { en: "Black", ru: "Чёрный", uk: "Чорний" }, hex: "#161616" }],
    sizes: MEN_SIZES,
    pairsWith: "junior-signal-tee",
    rating: 4.6,
    reviewCount: 64,
  },
  {
    id: "p08",
    slug: "essential-tee-3-pack",
    sku: "CLT-TE-108",
    category: "men",
    subcategory: "tees",
    name: { en: "Essential Tee 3-Pack", ru: "Набор футболок Essential (3 шт.)", uk: "Набір футболок Essential (3 шт.)" },
    tagline: { en: "Three fits, one drawer", ru: "Три футболки — один ящик комода", uk: "Три футболки — одна шухляда комода" },
    description: {
      en: "Three heavyweight crew tees in rotation-ready shades, priced to actually replace what's worn through in your drawer.",
      ru: "Три плотные футболки в универсальных оттенках — по цене, за которую действительно стоит обновить содержимое ящика комода.",
      uk: "Три щільні футболки в універсальних відтінках — за ціною, за яку дійсно варто оновити вміст шухляди комода.",
    },
    details: [
      { en: "3 tees, mixed core colors", ru: "3 футболки базовых цветов", uk: "3 футболки базових кольорів" },
      { en: "200gsm combed cotton", ru: "Чёсаный хлопок 200 г/м²", uk: "Гребінна бавовна 200 г/м²" },
      { en: "Best value per tee", ru: "Лучшая цена за штуку", uk: "Найкраща ціна за штуку" },
    ],
    care: { en: "Machine wash cold.", ru: "Машинная стирка в холодной воде.", uk: "Машинне прання в холодній воді." },
    priceUSD: 78,
    compareAtUSD: 96,
    images: [img("1523381210434-271e8be1f52b", { en: "Green tees hanging in a row", ru: "Зелёные футболки на вешалках в ряд", uk: "Зелені футболки на вішалках у ряд" })],
    sizes: MEN_SIZES,
    badge: "bestseller",
    rating: 4.8,
    reviewCount: 245,
  },
  {
    id: "p09",
    slug: "heritage-crewneck-sweatshirt",
    sku: "CLT-KN-109",
    category: "men",
    subcategory: "knitwear",
    name: { en: "Heritage Crewneck Sweatshirt", ru: "Свитшот Heritage", uk: "Світшот Heritage" },
    tagline: { en: "Brushed fleece, boxy fit", ru: "Начёсной флис, свободный крой", uk: "Начосний фліс, вільний крій" },
    description: {
      en: "Loopback fleece brushed soft on the inside, cut with a slightly dropped shoulder for an easy, worn-in fit from day one.",
      ru: "Флис с петельчатым плетением и мягким начёсом изнутри, крой с чуть опущенной линией плеча — комфортная посадка с первого дня.",
      uk: "Фліс із петельним плетінням та м'яким начосом зсередини, крій із трохи опущеною лінією плеча — комфортна посадка з першого дня.",
    },
    details: [
      { en: "360gsm loopback fleece", ru: "Петельчатый флис 360 г/м²", uk: "Петельний фліс 360 г/м²" },
      { en: "Dropped shoulder seam", ru: "Опущенная линия плеча", uk: "Опущена лінія плеча" },
      { en: "Ribbed cuffs and hem", ru: "Резинка на манжетах и подоле", uk: "Резинка на манжетах і подолі" },
    ],
    care: { en: "Machine wash cold, tumble dry low.", ru: "Машинная стирка в холодной воде, сушка при низкой температуре.", uk: "Машинне прання в холодній воді, сушіння за низької температури." },
    priceUSD: 88,
    images: [img("1620799140408-edc6dcb6d633", { en: "White sweatshirt laid flat with jeans and sneakers", ru: "Белый свитшот, джинсы и кроссовки на столе", uk: "Білий світшот, джинси та кросівки на столі" })],
    colors: [
      { name: { en: "Off-white", ru: "Молочный", uk: "Молочний" }, hex: "#efe9df" },
      { name: { en: "Charcoal", ru: "Графитовый", uk: "Графітовий" }, hex: "#3a3733" },
    ],
    sizes: MEN_SIZES,
    rating: 4.7,
    reviewCount: 119,
  },
  {
    id: "p10",
    slug: "straight-fit-selvedge-jean",
    sku: "CLT-DN-110",
    category: "men",
    subcategory: "denim",
    name: { en: "Straight-Fit Selvedge Jean", ru: "Прямые джинсы Selvedge", uk: "Прямі джинси Selvedge" },
    tagline: { en: "14.5oz Japanese selvedge denim", ru: "Японский селвидж-деним 14.5 унций", uk: "Японський селвідж-денім 14.5 унцій" },
    description: {
      en: "A straight leg cut from 14.5oz Japanese selvedge, sat on for a week by our own team before it ever hit the rack.",
      ru: "Прямые джинсы из японского селвидж-денима плотностью 14.5 унций — испытаны нашей же командой в носке ещё до поступления в продажу.",
      uk: "Прямі джинси з японського селвідж-деніму щільністю 14.5 унцій — випробувані нашою ж командою в носінні ще до надходження в продаж.",
    },
    details: [
      { en: "14.5oz Japanese selvedge denim", ru: "Японский селвидж-деним 14.5 унций", uk: "Японський селвідж-денім 14.5 унцій" },
      { en: "Straight leg, mid rise", ru: "Прямой крой, средняя посадка", uk: "Прямий крій, середня посадка" },
      { en: "Copper rivets, chain-stitched hem", ru: "Медные заклёпки, цепной шов на подоле", uk: "Мідні заклепки, ланцюговий шов на подолі" },
    ],
    care: { en: "Wash inside-out, cold, sparingly.", ru: "Стирать вывернутыми наизнанку, в холодной воде, редко.", uk: "Прати вивернутими навиворіт, у холодній воді, рідко." },
    priceUSD: 128,
    images: [img("1560243563-062bfc001d68", { en: "Wall display of folded jeans", ru: "Стена с разложенными джинсами", uk: "Стіна з розкладеними джинсами" })],
    colors: [{ name: { en: "Raw Indigo", ru: "Необработанное индиго", uk: "Необроблене індиго" }, hex: "#2c3a52" }],
    sizes: ["28", "30", "32", "34", "36", "38"],
    rating: 4.8,
    reviewCount: 97,
  },
  {
    id: "p11",
    slug: "trailrunner-sneaker",
    sku: "CLT-FW-111",
    category: "men",
    subcategory: "footwear",
    name: { en: "Trailrunner Sneaker", ru: "Кроссовки Trailrunner", uk: "Кросівки Trailrunner" },
    tagline: { en: "Recycled knit upper, EVA sole", ru: "Верх из переработанного трикотажа, подошва EVA", uk: "Верх із переробленого трикотажу, підошва EVA" },
    description: {
      en: "A low-profile runner in a recycled knit upper with a two-tone sole. Light enough to forget you're wearing it.",
      ru: "Низкопрофильные кроссовки с верхом из переработанного трикотажа и двухцветной подошвой. Настолько лёгкие, что забываешь о них.",
      uk: "Низькопрофільні кросівки з верхом із переробленого трикотажу та двоколірною підошвою. Настільки легкі, що забуваєш про них.",
    },
    details: [
      { en: "Recycled knit upper", ru: "Верх из переработанного трикотажа", uk: "Верх із переробленого трикотажу" },
      { en: "Molded EVA midsole", ru: "Формованная промежуточная подошва EVA", uk: "Формована проміжна підошва EVA" },
      { en: "Reflective heel tab", ru: "Светоотражающая нашивка на пятке", uk: "Світловідбивна нашивка на п'яті" },
    ],
    care: { en: "Wipe clean, air dry.", ru: "Протирать влажной тканью, сушить на воздухе.", uk: "Протирати вологою тканиною, сушити на повітрі." },
    priceUSD: 150,
    images: [img("1600185365483-26d7a4cc7519", { en: "White and orange sneaker floating on a grey background", ru: "Бело-оранжевый кроссовок на сером фоне", uk: "Біло-помаранчевий кросівок на сірому фоні" })],
    colors: [{ name: { en: "Ember", ru: "Оранжевый", uk: "Помаранчевий" }, hex: "#e05a2b" }],
    sizes: ["40", "41", "42", "43", "44", "45"],
    badge: "new",
    rating: 4.6,
    reviewCount: 58,
  },
  {
    id: "p12",
    slug: "weekend-outfit-set",
    sku: "CLT-BN-112",
    category: "men",
    subcategory: "tees",
    name: { en: "Weekend Outfit Set", ru: "Комплект Weekend", uk: "Комплект Weekend" },
    tagline: { en: "Tee, jeans and sneakers, curated", ru: "Футболка, джинсы и кроссовки — уже подобраны", uk: "Футболка, джинси та кросівки — вже підібрані" },
    description: {
      en: "The whole off-duty uniform in one order: a core tee, straight jeans and a low-top sneaker, pre-matched so you don't have to.",
      ru: "Готовый образ на выходные одним заказом: базовая футболка, прямые джинсы и низкие кроссовки — уже сочетаются между собой.",
      uk: "Готовий образ на вихідні одним замовленням: базова футболка, прямі джинси та низькі кросівки — вже поєднуються між собою.",
    },
    details: [
      { en: "Includes tee, jeans and sneakers", ru: "В комплекте: футболка, джинсы и кроссовки", uk: "У комплекті: футболка, джинси та кросівки" },
      { en: "10% saving vs. buying separately", ru: "Экономия 10% при покупке по отдельности", uk: "Економія 10% при купівлі окремо" },
      { en: "Sizes confirmed at checkout", ru: "Размеры уточняются при оформлении заказа", uk: "Розміри уточнюються при оформленні замовлення" },
    ],
    care: { en: "See individual care labels.", ru: "См. инструкции по уходу на отдельных изделиях.", uk: "Див. інструкції з догляду на окремих виробах." },
    priceUSD: 196,
    compareAtUSD: 218,
    images: [img("1544441893-675973e31985", { en: "Flatlay of jeans, a black tee and sneakers", ru: "Джинсы, чёрная футболка и кроссовки на плоской раскладке", uk: "Джинси, чорна футболка та кросівки на пласкій розкладці" })],
    sizes: MEN_SIZES,
    badge: "limited",
    rating: 4.7,
    reviewCount: 39,
  },
  {
    id: "p13",
    slug: "young-foreman-cardigan-set",
    sku: "CLT-BY-113",
    category: "boys",
    subcategory: "knitwear",
    name: { en: "Young Foreman Cardigan Set", ru: "Комплект-кардиган Young Foreman", uk: "Комплект-кардиган Young Foreman" },
    tagline: { en: "Cardigan, shirt collar and bow tie", ru: "Кардиган, рубашка и галстук-бабочка", uk: "Кардиган, сорочка та метелик" },
    description: {
      en: "A three-piece set that does the dressing-up for you: knit cardigan, collared shirt and matching bow tie, sized for ages 4–13.",
      ru: "Комплект из трёх вещей, который сам решает вопрос нарядного образа: кардиган, рубашка с воротником и галстук-бабочка в тон. Размеры для детей 4–13 лет.",
      uk: "Комплект із трьох речей, який сам вирішує питання святкового образу: кардиган, сорочка з коміром та метелик у тон. Розміри для дітей 4–13 років.",
    },
    details: [
      { en: "Cardigan, shirt and bow tie included", ru: "В комплекте кардиган, рубашка и галстук-бабочка", uk: "У комплекті кардиган, сорочка та метелик" },
      { en: "Soft cotton-blend knit", ru: "Мягкий трикотаж с добавлением хлопка", uk: "М'який трикотаж з додаванням бавовни" },
      { en: "Machine washable", ru: "Можно стирать в машине", uk: "Можна прати в машині" },
    ],
    care: { en: "Machine wash cold, low tumble dry.", ru: "Машинная стирка в холодной воде, деликатная сушка.", uk: "Машинне прання в холодній воді, делікатне сушіння." },
    priceUSD: 74,
    images: [img("1519238263530-99bdd11df2ea", { en: "Boy smiling in a navy cardigan and bow tie", ru: "Мальчик улыбается в синем кардигане и галстуке-бабочке", uk: "Хлопчик усміхається в синьому кардигані та метелику" })],
    colors: [{ name: { en: "Navy", ru: "Тёмно-синий", uk: "Темно-синій" }, hex: "#232c47" }],
    sizes: BOYS_SIZES,
    badge: "new",
    rating: 4.9,
    reviewCount: 27,
  },
  {
    id: "p14",
    slug: "junior-signal-tee",
    sku: "CLT-BY-114",
    category: "boys",
    subcategory: "tees",
    name: { en: "Junior Signal Tee", ru: "Детская футболка Signal", uk: "Дитяча футболка Signal" },
    tagline: { en: "The mini match to our Signal Badge Tee", ru: "Уменьшенная копия футболки Signal Badge", uk: "Зменшена копія футболки Signal Badge" },
    description: {
      en: "Same embroidered badge, same heavyweight cotton, cut down to size — so dad and son can match without either one compromising.",
      ru: "Тот же вышитый шеврон, тот же плотный хлопок, только в детском размере — чтобы отец и сын могли одеваться одинаково.",
      uk: "Той самий вишитий шеврон, та сама щільна бавовна, лише в дитячому розмірі — щоб батько й син могли вдягатися однаково.",
    },
    details: [
      { en: "Embroidered chest badge", ru: "Вышитый нагрудный шеврон", uk: "Вишитий нагрудний шеврон" },
      { en: "Matches the adult Signal Badge Tee", ru: "Пара к взрослой Signal Badge Tee", uk: "Пара до дорослої Signal Badge Tee" },
      { en: "Reinforced knee-height hem for play", ru: "Усиленный подол для активных игр", uk: "Посилений поділ для активних ігор" },
    ],
    care: { en: "Machine wash cold, inside-out.", ru: "Машинная стирка в холодной воде, вывернув наизнанку.", uk: "Машинне прання в холодній воді, вивернувши навиворіт." },
    priceUSD: 26,
    images: [img("1618354691373-d851c5c3a990", { en: "Black tee with an embroidered badge on a hanger", ru: "Чёрная футболка с вышитым шевроном на вешалке", uk: "Чорна футболка з вишитим шевроном на вішалці" })],
    colors: [{ name: { en: "Black", ru: "Чёрный", uk: "Чорний" }, hex: "#161616" }],
    sizes: BOYS_SIZES,
    pairsWith: "signal-badge-tee",
    rating: 4.8,
    reviewCount: 22,
  },
  {
    id: "p15",
    slug: "junior-fieldhouse-cap",
    sku: "CLT-BY-115",
    category: "boys",
    subcategory: "headwear",
    name: { en: "Junior Fieldhouse Cap", ru: "Детская кепка Fieldhouse", uk: "Дитяча кепка Fieldhouse" },
    tagline: { en: "Scaled-down brim, same six-panel build", ru: "Уменьшенный козырёк, та же шестипанельная конструкция", uk: "Зменшений козирок, та сама шестипанельна конструкція" },
    description: {
      en: "The same six-panel twill cap as ours, scaled down and fitted with a wider adjustable band for growing heads.",
      ru: "Та же шестипанельная кепка из твила, что и у нас, только меньшего размера, с более широким регулируемым ремешком.",
      uk: "Та сама шестипанельна кепка з твілу, що й у нас, лише меншого розміру, з ширшим регульованим ремінцем.",
    },
    details: [
      { en: "Brushed cotton twill", ru: "Начёсной хлопковый твил", uk: "Начосний бавовняний твіл" },
      { en: "Adjustable strap, ages 4–13", ru: "Регулируемый ремешок, для детей 4–13 лет", uk: "Регульований ремінець, для дітей 4–13 років" },
      { en: "Matches the adult Fieldhouse Cap", ru: "Пара к взрослой кепке Fieldhouse", uk: "Пара до дорослої кепки Fieldhouse" },
    ],
    care: { en: "Spot clean only.", ru: "Только точечная чистка.", uk: "Тільки точкове чищення." },
    priceUSD: 24,
    images: [img("1622445275576-721325763afe", { en: "Man wearing a white cap", ru: "Мужчина в белой кепке", uk: "Чоловік у білій кепці" })],
    colors: [{ name: { en: "White", ru: "Белый", uk: "Білий" }, hex: "#f2ede6" }],
    sizes: ["One Size"],
    pairsWith: "fieldhouse-cap",
    rating: 4.7,
    reviewCount: 18,
  },
  {
    id: "p16",
    slug: "fieldhouse-cap",
    sku: "CLT-AC-116",
    category: "accessories",
    subcategory: "headwear",
    name: { en: "Fieldhouse Cap", ru: "Кепка Fieldhouse", uk: "Кепка Fieldhouse" },
    tagline: { en: "Six-panel twill, brass buckle", ru: "Шестипанельный твил, латунная пряжка", uk: "Шестипанельний твіл, латунна пряжка" },
    description: {
      en: "A six-panel twill cap with a low profile and a brass buckle strap at the back. Comes in a matching junior size.",
      ru: "Шестипанельная кепка из твила с невысокой тульей и латунной пряжкой сзади. Есть детский вариант в комплект.",
      uk: "Шестипанельна кепка з твілу з невисокою тулією та латунною пряжкою ззаду. Є дитячий варіант у комплект.",
    },
    details: [
      { en: "Brushed cotton twill", ru: "Начёсной хлопковый твил", uk: "Начосний бавовняний твіл" },
      { en: "Brass slide buckle", ru: "Латунная скользящая пряжка", uk: "Латунна ковзна пряжка" },
      { en: "Matches Junior Fieldhouse Cap", ru: "Пара к детской кепке Junior Fieldhouse", uk: "Пара до дитячої кепки Junior Fieldhouse" },
    ],
    care: { en: "Spot clean only.", ru: "Только точечная чистка.", uk: "Тільки точкове чищення." },
    priceUSD: 34,
    images: [img("1622445275576-721325763afe", { en: "Man wearing a white cap", ru: "Мужчина в белой кепке", uk: "Чоловік у білій кепці" })],
    colors: [{ name: { en: "White", ru: "Белый", uk: "Білий" }, hex: "#f2ede6" }],
    sizes: ["One Size"],
    pairsWith: "junior-fieldhouse-cap",
    rating: 4.6,
    reviewCount: 63,
  },
  {
    id: "p17",
    slug: "ledger-silk-tie",
    sku: "CLT-AC-117",
    category: "accessories",
    subcategory: "neckwear",
    name: { en: "Ledger Silk Tie", ru: "Шёлковый галстук Ledger", uk: "Шовкова краватка Ledger" },
    tagline: { en: "Handrolled edges, 100% mulberry silk", ru: "Ручная обработка края, 100% тутовый шёлк", uk: "Ручна обробка краю, 100% тутовий шовк" },
    description: {
      en: "A slim, hand-finished tie in mulberry silk twill, woven in a quiet micro-texture that reads as solid from across the room.",
      ru: "Узкий галстук ручной работы из твила тутового шёлка с едва заметной микротекстурой, которая издалека читается как однотонная.",
      uk: "Вузька краватка ручної роботи з твілу тутового шовку з ледь помітною мікротекстурою, яка здалеку читається як однотонна.",
    },
    details: [
      { en: "100% mulberry silk twill", ru: "100% твил тутового шёлка", uk: "100% твіл тутового шовку" },
      { en: "Hand-rolled edges", ru: "Ручная обработка краёв", uk: "Ручна обробка країв" },
      { en: "6cm blade width", ru: "Ширина 6 см", uk: "Ширина 6 см" },
    ],
    care: { en: "Dry clean only.", ru: "Только химчистка.", uk: "Тільки хімчистка." },
    priceUSD: 58,
    images: [img("1425421669292-0c3da3b8f529", { en: "Man adjusting a silk tie", ru: "Мужчина поправляет шёлковый галстук", uk: "Чоловік поправляє шовкову краватку" })],
    colors: [{ name: { en: "Burgundy", ru: "Бордовый", uk: "Бордовий" }, hex: "#5c2430" }],
    sizes: ["One Size"],
    rating: 4.8,
    reviewCount: 34,
  },
  {
    id: "p18",
    slug: "ledger-field-watch",
    sku: "CLT-AC-118",
    category: "accessories",
    subcategory: "watches",
    name: { en: "Ledger Field Watch", ru: "Часы Ledger Field", uk: "Годинник Ledger Field" },
    tagline: { en: "Sapphire crystal, 5ATM", ru: "Сапфировое стекло, 5 атм", uk: "Сапфірове скло, 5 атм" },
    description: {
      en: "A no-nonsense field watch with a sapphire crystal face and a quick-release leather strap, rated to 5ATM for daily wear.",
      ru: "Практичные полевые часы с сапфировым стеклом и быстросъёмным кожаным ремешком, водозащита 5 атм для повседневной носки.",
      uk: "Практичний польовий годинник із сапфіровим склом та швидкознімним шкіряним ремінцем, водозахист 5 атм для щоденного носіння.",
    },
    details: [
      { en: "Sapphire crystal face", ru: "Сапфировое стекло", uk: "Сапфірове скло" },
      { en: "Quick-release leather strap", ru: "Быстросъёмный кожаный ремешок", uk: "Швидкознімний шкіряний ремінець" },
      { en: "Water resistant to 5ATM", ru: "Водозащита 5 атм", uk: "Водозахист 5 атм" },
    ],
    care: { en: "Wipe clean, avoid solvents.", ru: "Протирать сухой тканью, избегать растворителей.", uk: "Протирати сухою тканиною, уникати розчинників." },
    priceUSD: 210,
    images: [img("1495856458515-0637185db551", { en: "Field watch with a tan leather strap resting on a rock overlooking a valley", ru: "Полевые часы с бежевым кожаным ремешком на камне с видом на долину", uk: "Польовий годинник із бежевим шкіряним ремінцем на камені з видом на долину" })],
    colors: [{ name: { en: "Tan / Steel", ru: "Бежевый / сталь", uk: "Бежевий / сталь" }, hex: "#9a7b56" }],
    sizes: ["One Size"],
    badge: "new",
    rating: 4.9,
    reviewCount: 41,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.subcategory === product.subcategory)
  ).slice(0, count);
}

export const HERO_IMAGES = {
  storeInterior: img("1441984904996-e0b6ba687e04", { en: "Menswear store interior", ru: "Интерьер мужского магазина одежды", uk: "Інтер'єр чоловічого магазину одягу" }),
  storefront: img("1490481651871-ab68de25d43d", { en: "Clothes rack with tops on hangers", ru: "Вешалка с одеждой на плечиках", uk: "Вішалка з одягом на плічках" }),
  neutralRack: img("1512436991641-6745cdb1723f", { en: "Clothes rack in neutral tones", ru: "Вешалка с одеждой в нейтральных тонах", uk: "Вішалка з одягом у нейтральних тонах" }),
  colorRack: img("1542060748-10c28b62716f", { en: "Rack of colorful shirts", ru: "Вешалка с разноцветными рубашками", uk: "Вішалка з різнокольоровими сорочками" }),
  // Actually a flatlay (jeans, knit sweater, mug, ankle boots) — kept under this key name, alt text is accurate.
  coat: img("1516762689617-e1cffcef479d", { en: "Flatlay of jeans, a knit sweater and ankle boots", ru: "Джинсы, вязаный свитер и ботинки на плоской раскладке", uk: "Джинси, в'язаний светр і черевики на пласкій розкладці" }),
};
