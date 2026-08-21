import type { LocalizedText } from "@/lib/i18n/locales";

export interface LegalSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface LegalPage {
  title: LocalizedText;
  updated: string;
  intro: LocalizedText;
  sections: LegalSection[];
}

const t = (en: string, ru: string): LocalizedText => ({ en, ru });

export const TERMS_PAGE: LegalPage = {
  title: t("Terms & Order Rules", "Условия и правила заказа"),
  updated: "2026-01-15",
  intro: t(
    "These Terms govern every order placed on this site. By placing an order you accept the rules below, including how orders are confirmed, changed, and cancelled.",
    "Настоящие Условия регулируют каждый заказ, оформленный на этом сайте. Оформляя заказ, вы принимаете правила ниже — в том числе порядок подтверждения, изменения и отмены заказа."
  ),
  sections: [
    {
      heading: t("1. Acceptance of these terms", "1. Принятие условий"),
      paragraphs: [
        t(
          "By browsing this site or placing an order, you agree to be bound by these Terms & Order Rules, our Privacy Policy, our Shipping & Returns Policy, and our Currency & Payment Policy. If you do not agree, please do not place an order.",
          "Просматривая этот сайт или оформляя заказ, вы соглашаетесь соблюдать настоящие Условия и правила заказа, нашу Политику конфиденциальности, Политику доставки и возврата, а также Политику валют и оплаты. Если вы не согласны — пожалуйста, не оформляйте заказ."
        ),
      ],
    },
    {
      heading: t("2. Who can order", "2. Кто может оформить заказ"),
      paragraphs: [
        t(
          "You must be at least 18 years old, or place an order under the supervision of a parent or legal guardian, to buy from this site. Boys' sizing is designed for children, but the purchaser and account holder must always be an adult. Orders are shipped to the adult purchaser's address.",
          "Для покупки на этом сайте вам должно быть не менее 18 лет, либо заказ должен оформляться под наблюдением родителя или законного опекуна. Детские размеры (для мальчиков) рассчитаны на детей, однако покупателем и владельцем аккаунта всегда должен быть совершеннолетний. Заказ доставляется по адресу совершеннолетнего покупателя."
        ),
      ],
    },
    {
      heading: t("3. Product information & pricing", "3. Информация о товарах и цены"),
      paragraphs: [
        t(
          "We describe products as accurately as we can, but colors may vary slightly by screen and lighting. Prices are shown in USD, our settlement currency, with an indicative conversion available in other currencies — see our Currency & Payment Policy for details. We reserve the right to correct pricing or listing errors at any time, including after an order has been placed; if a corrected price is materially higher, we will contact you before proceeding and you may cancel at no cost.",
          "Мы стараемся максимально точно описывать товары, однако оттенки цвета на экране могут немного отличаться от реальных. Цены указаны в долларах США — расчётной валюте магазина, с ориентировочной конвертацией в другие валюты (подробнее — в Политике валют и оплаты). Мы оставляем за собой право исправить ошибку в цене или описании товара в любой момент, в том числе после оформления заказа; если исправленная цена окажется существенно выше, мы свяжемся с вами до продолжения обработки заказа, и вы сможете бесплатно его отменить."
        ),
      ],
    },
    {
      heading: t("4. Order acceptance & confirmation", "4. Подтверждение и принятие заказа"),
      paragraphs: [
        t(
          "Placing an order is an offer to buy; it is not accepted until we send an order confirmation email with your order number. We may decline or cancel an order for reasons including suspected fraud, pricing errors, or unavailable stock, in which case any payment taken will be refunded in full.",
          "Оформление заказа является предложением о покупке; заказ считается принятым только после отправки письма-подтверждения с номером заказа. Мы можем отклонить или отменить заказ по таким причинам, как подозрение в мошенничестве, ошибка в цене или отсутствие товара на складе — в этом случае любая списанная оплата будет возвращена в полном объёме."
        ),
      ],
    },
    {
      heading: t("5. Changing or cancelling an order", "5. Изменение и отмена заказа"),
      paragraphs: [
        t(
          "You can request a change or cancellation by contacting us within 2 hours of placing your order, before it has been dispatched. Once an order has shipped, it can no longer be cancelled — see our Shipping & Returns Policy for the return process instead.",
          "Вы можете запросить изменение или отмену заказа, связавшись с нами в течение 2 часов после оформления — до момента отправки. После отправки заказ отменить уже нельзя — в этом случае воспользуйтесь процедурой возврата, описанной в Политике доставки и возврата."
        ),
      ],
    },
    {
      heading: t("6. Intellectual property", "6. Интеллектуальная собственность"),
      paragraphs: [
        t(
          "All trademarks, product names, photography, and site content are the property of COLT Supply Co. (or used under licence) and may not be reproduced without written permission.",
          "Все товарные знаки, названия товаров, фотографии и содержимое сайта являются собственностью COLT Supply Co. (или используются по лицензии) и не могут воспроизводиться без письменного разрешения."
        ),
      ],
    },
    {
      heading: t("7. Limitation of liability", "7. Ограничение ответственности"),
      paragraphs: [
        t(
          "To the extent permitted by law, our liability for any claim relating to an order is limited to the amount paid for that order. Nothing in these Terms limits liability that cannot legally be limited, such as liability for gross negligence or wilful misconduct.",
          "В пределах, допустимых законом, наша ответственность по любой претензии, связанной с заказом, ограничена суммой, уплаченной за этот заказ. Ничто в настоящих Условиях не ограничивает ответственность, которую нельзя ограничить по закону, включая ответственность за грубую небрежность или умышленные действия."
        ),
      ],
    },
    {
      heading: t("8. Governing law", "8. Применимое право"),
      paragraphs: [
        t(
          "These Terms are governed by the laws of the jurisdiction in which COLT Supply Co. is registered, without regard to conflict-of-law principles, without prejudice to any mandatory consumer-protection rights you have under the laws of your country of residence.",
          "Настоящие Условия регулируются законодательством юрисдикции, в которой зарегистрирована компания COLT Supply Co., без учёта коллизионных норм, что не ограничивает ваши обязательные права потребителя по законодательству страны вашего проживания."
        ),
      ],
    },
    {
      heading: t("9. Changes to these terms", "9. Изменения условий"),
      paragraphs: [
        t(
          "We may update these Terms from time to time. The version in effect at the time you place an order is the one that applies to that order. The \"updated\" date at the top of this page reflects the latest revision.",
          "Мы можем время от времени обновлять настоящие Условия. К заказу применяется та версия, которая действовала на момент его оформления. Дата «обновлено» в начале страницы отражает последнюю редакцию."
        ),
      ],
    },
    {
      heading: t("10. Contact", "10. Контакты"),
      paragraphs: [
        t(
          "Questions about an order or these Terms can be sent to support@coltsupply.example.",
          "Вопросы по заказу или настоящим Условиям можно направлять на support@coltsupply.example."
        ),
      ],
    },
  ],
};

export const PRIVACY_PAGE: LegalPage = {
  title: t("Privacy Policy", "Политика конфиденциальности"),
  updated: "2026-01-15",
  intro: t(
    "This policy explains what information we collect when you use this site, why we collect it, and the choices you have.",
    "Эта политика объясняет, какую информацию мы собираем при использовании сайта, зачем мы её собираем и какой выбор есть у вас."
  ),
  sections: [
    {
      heading: t("1. Information we collect", "1. Какую информацию мы собираем"),
      paragraphs: [
        t(
          "When you place an order we collect your name, email address, phone number, shipping address, and order details. When you contact us or subscribe to our newsletter, we collect your name and email address. We do not collect or store full payment card numbers — see our Currency & Payment Policy.",
          "При оформлении заказа мы собираем ваше имя, адрес электронной почты, номер телефона, адрес доставки и данные заказа. При обращении в поддержку или подписке на рассылку мы собираем имя и адрес электронной почты. Мы не собираем и не храним полные номера банковских карт — см. Политику валют и оплаты."
        ),
      ],
    },
    {
      heading: t("2. How we use this information", "2. Как мы используем эту информацию"),
      paragraphs: [
        t(
          "We use this information to process and ship your order, communicate with you about it, respond to enquiries, and, if you opted in, send occasional newsletter emails about new arrivals and restocks. We do not sell your personal information.",
          "Мы используем эту информацию для обработки и отправки заказа, связи с вами по его поводу, ответов на обращения и, если вы дали согласие, для редких писем-рассылок о новинках и пополнении склада. Мы не продаём ваши персональные данные."
        ),
      ],
    },
    {
      heading: t("3. Cookies", "3. Cookie-файлы"),
      paragraphs: [
        t(
          "This site uses a small number of first-party cookies to remember your theme, language, and currency preference. See our Cookie Policy for the full list and how to manage them.",
          "Сайт использует небольшое количество собственных (first-party) cookie-файлов для запоминания выбранной темы, языка и валюты. Полный список и способы управления — в нашей Политике cookie."
        ),
      ],
    },
    {
      heading: t("4. Sharing with third parties", "4. Передача третьим лицам"),
      paragraphs: [
        t(
          "We share order information only with the service providers needed to fulfil it — such as payment processors and shipping carriers — and only to the extent required. We do not share your information with third parties for their own marketing purposes.",
          "Мы передаём данные заказа только тем поставщикам услуг, которые необходимы для его выполнения — например, платёжным системам и службам доставки — и только в необходимом объёме. Мы не передаём ваши данные третьим лицам для их собственного маркетинга."
        ),
      ],
    },
    {
      heading: t("5. Data retention", "5. Хранение данных"),
      paragraphs: [
        t(
          "We keep order records for as long as needed for accounting, warranty, and legal purposes, and delete or anonymise other personal information when it is no longer needed for the purpose it was collected for.",
          "Данные заказов хранятся столько, сколько необходимо для бухгалтерского учёта, гарантийных и юридических целей; прочие персональные данные удаляются или обезличиваются, когда необходимость в них отпадает."
        ),
      ],
    },
    {
      heading: t("6. Your rights", "6. Ваши права"),
      paragraphs: [
        t(
          "Depending on where you live, you may have the right to access, correct, export, or delete your personal information, and to withdraw newsletter consent at any time via the unsubscribe link. To exercise these rights, contact support@coltsupply.example.",
          "В зависимости от страны проживания вы можете иметь право на доступ, исправление, экспорт или удаление своих персональных данных, а также на отзыв согласия на рассылку в любой момент по ссылке отписки в письме. Для реализации этих прав обращайтесь на support@coltsupply.example."
        ),
      ],
    },
    {
      heading: t("7. Children's privacy", "7. Конфиденциальность данных детей"),
      paragraphs: [
        t(
          "This site sells boys' clothing, but accounts and orders are placed by adults. We do not knowingly collect personal information directly from children, and no account or checkout field asks a child to submit their own personal data.",
          "Этот сайт продаёт одежду для мальчиков, однако аккаунты и заказы оформляются взрослыми. Мы сознательно не собираем персональные данные непосредственно у детей, и ни одно поле аккаунта или оформления заказа не предполагает ввод ребёнком собственных персональных данных."
        ),
      ],
    },
    {
      heading: t("8. Security", "8. Безопасность"),
      paragraphs: [
        t(
          "We use reasonable technical and organisational measures to protect your information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
          "Мы применяем разумные технические и организационные меры для защиты ваших данных. Ни один способ передачи или хранения данных не является абсолютно безопасным, и мы не можем гарантировать полную защиту."
        ),
      ],
    },
    {
      heading: t("9. Changes to this policy", "9. Изменения политики"),
      paragraphs: [
        t(
          "We may update this Privacy Policy from time to time; material changes will be reflected by an updated date at the top of this page.",
          "Мы можем время от времени обновлять настоящую Политику конфиденциальности; существенные изменения будут отражены обновлённой датой в начале страницы."
        ),
      ],
    },
    {
      heading: t("10. Contact", "10. Контакты"),
      paragraphs: [
        t("Privacy questions can be sent to privacy@coltsupply.example.", "Вопросы по конфиденциальности можно направлять на privacy@coltsupply.example."),
      ],
    },
  ],
};

export const SHIPPING_PAGE: LegalPage = {
  title: t("Shipping & Returns", "Доставка и возврат"),
  updated: "2026-01-15",
  intro: t(
    "How orders are processed, shipped, and — if needed — returned or exchanged.",
    "Как обрабатываются и доставляются заказы, и что делать, если товар нужно вернуть или обменять."
  ),
  sections: [
    {
      heading: t("1. Processing time", "1. Срок обработки заказа"),
      paragraphs: [
        t(
          "Orders are processed within 1–2 business days. You'll receive a confirmation email when your order is placed and a dispatch email once it ships.",
          "Заказы обрабатываются в течение 1–2 рабочих дней. Вы получите письмо-подтверждение при оформлении заказа и письмо об отправке, когда заказ уйдёт в доставку."
        ),
      ],
    },
    {
      heading: t("2. Shipping methods & rates", "2. Способы и стоимость доставки"),
      paragraphs: [
        t(
          "Standard shipping (5–7 business days) is free on all orders. Express shipping (2–3 business days) is available at checkout for a flat fee. Delivery estimates start from the dispatch date, not the order date.",
          "Стандартная доставка (5–7 рабочих дней) бесплатна для всех заказов. Экспресс-доставка (2–3 рабочих дня) доступна при оформлении заказа за фиксированную плату. Сроки доставки отсчитываются от даты отправки, а не от даты заказа."
        ),
      ],
    },
    {
      heading: t("3. International shipping & customs", "3. Международная доставка и таможня"),
      paragraphs: [
        t(
          "For orders shipped outside the seller's home country, the recipient is responsible for any import duties, taxes, or customs fees charged on delivery. These are not included in the checkout total.",
          "Для заказов, доставляемых за пределы страны продавца, получатель самостоятельно оплачивает импортные пошлины, налоги и таможенные сборы при получении. Эти суммы не включены в итоговую сумму при оформлении заказа."
        ),
      ],
    },
    {
      heading: t("4. Order tracking", "4. Отслеживание заказа"),
      paragraphs: [
        t(
          "A tracking link is included in your dispatch email. If tracking hasn't updated within 3 business days of dispatch, contact support@coltsupply.example.",
          "Ссылка для отслеживания указана в письме об отправке. Если статус не обновляется в течение 3 рабочих дней после отправки, обратитесь на support@coltsupply.example."
        ),
      ],
    },
    {
      heading: t("5. Returns eligibility", "5. Условия возврата"),
      paragraphs: [
        t(
          "Unworn, unwashed items with original tags attached can be returned within 30 days of delivery for a refund or exchange. Footwear must be returned in its original box, undamaged. Underwear and final-sale items (marked as such at checkout) cannot be returned for hygiene or clearance reasons.",
          "Неношеные, нестираные товары с оригинальными бирками можно вернуть в течение 30 дней с момента получения для возврата денег или обмена. Обувь необходимо вернуть в оригинальной коробке, без повреждений. Нижнее бельё и товары финальной распродажи (отмеченные как таковые при оформлении заказа) возврату не подлежат по гигиеническим причинам или в связи с распродажей."
        ),
      ],
    },
    {
      heading: t("6. How to return an item", "6. Как оформить возврат"),
      paragraphs: [
        t(
          "Email support@coltsupply.example with your order number and the item(s) you'd like to return. We'll send a return authorisation and instructions; returns sent without authorisation may be delayed.",
          "Напишите на support@coltsupply.example, указав номер заказа и товары, которые хотите вернуть. Мы вышлем номер разрешения на возврат и инструкции; возвраты без такого разрешения могут обрабатываться с задержкой."
        ),
      ],
    },
    {
      heading: t("7. Refunds", "7. Возврат денежных средств"),
      paragraphs: [
        t(
          "Once we receive and inspect a returned item, we issue a refund to the original payment method within 5–10 business days. Original shipping fees are non-refundable, except when the return is due to our error.",
          "После получения и проверки возвращённого товара мы возвращаем денежные средства на исходный способ оплаты в течение 5–10 рабочих дней. Первоначальная стоимость доставки не возвращается, за исключением случаев, когда возврат вызван нашей ошибкой."
        ),
      ],
    },
    {
      heading: t("8. Exchanges", "8. Обмен"),
      paragraphs: [
        t(
          "Need a different size, including switching between a men's cut and its matching boys' size? Request an exchange the same way as a return; we'll ship the replacement once the original item is received.",
          "Нужен другой размер — в том числе переход между мужской моделью и её детской парой? Оформите обмен так же, как возврат; мы отправим замену после получения оригинального товара."
        ),
      ],
    },
    {
      heading: t("9. Damaged or defective items", "9. Повреждённые или бракованные товары"),
      paragraphs: [
        t(
          "If an item arrives damaged or defective, contact us within 14 days of delivery with photos; we'll arrange a free replacement or full refund, including return shipping.",
          "Если товар пришёл повреждённым или с браком, свяжитесь с нами в течение 14 дней после получения, приложив фотографии; мы бесплатно организуем замену или полный возврат средств, включая обратную доставку."
        ),
      ],
    },
  ],
};

export const CURRENCY_PAGE: LegalPage = {
  title: t("Currency & Payment Policy", "Валюта и оплата"),
  updated: "2026-01-15",
  intro: t(
    "How prices, currencies, and payments work on this site.",
    "Как на этом сайте работают цены, валюты и оплата."
  ),
  sections: [
    {
      heading: t("1. Settlement currency", "1. Расчётная валюта"),
      paragraphs: [
        t(
          "All orders are priced and charged in US Dollars (USD), regardless of the display currency you've selected. USD is the only currency actually settled at checkout.",
          "Все заказы указываются в ценах и списываются в долларах США (USD), независимо от выбранной вами валюты отображения. USD — единственная валюта, в которой фактически происходит списание при оформлении заказа."
        ),
      ],
    },
    {
      heading: t("2. Displayed currencies", "2. Отображаемые валюты"),
      paragraphs: [
        t(
          "For your convenience, prices can also be displayed in EUR, GBP, or UAH using the currency switcher in the header. These amounts are an indicative conversion from the USD price, intended to help you estimate cost — they are not a separate, bookable price.",
          "Для удобства цены также можно отображать в EUR, GBP или UAH с помощью переключателя валют в шапке сайта. Эти суммы являются ориентировочной конвертацией из цены в USD и предназначены для оценки стоимости — это не отдельная фиксированная цена для оформления заказа."
        ),
      ],
    },
    {
      heading: t("3. Exchange rate disclaimer", "3. Отказ от ответственности за курс обмена"),
      paragraphs: [
        t(
          "Displayed conversion rates are fixed for demonstration purposes on this site and are not updated in real time against live market rates. Your card issuer or bank will apply its own exchange rate and may charge a foreign transaction fee when your statement currency differs from USD; the amount on your statement may therefore differ slightly from the converted amount shown at checkout.",
          "Отображаемые курсы конвертации зафиксированы для демонстрационных целей на этом сайте и не обновляются в реальном времени по актуальным рыночным курсам. Ваш банк-эмитент карты применит собственный курс обмена и может взимать комиссию за операцию в иностранной валюте, если валюта вашего счёта отличается от USD; поэтому сумма в выписке может немного отличаться от конвертированной суммы, показанной при оформлении заказа."
        ),
      ],
    },
    {
      heading: t("4. Accepted payment methods", "4. Принимаемые способы оплаты"),
      paragraphs: [
        t(
          "At checkout you can choose a credit or debit card, PayPal, or cash on delivery (where available in your region). This is a demonstration storefront: no real payment is processed, and no card number, expiry date, or CVC entered at checkout is transmitted, stored, or retained anywhere.",
          "При оформлении заказа вы можете выбрать оплату банковской картой, через PayPal или наличными при получении (там, где это доступно в вашем регионе). Это демонстрационный магазин: реальные платежи не обрабатываются, а номер карты, срок действия и CVC, введённые при оформлении заказа, никуда не передаются, не сохраняются и не хранятся."
        ),
      ],
    },
    {
      heading: t("5. Taxes & duties", "5. Налоги и пошлины"),
      paragraphs: [
        t(
          "The estimated tax shown at checkout is indicative. Import duties and customs fees for international orders are not included — see our Shipping & Returns Policy.",
          "Ориентировочный налог, отображаемый при оформлении заказа, носит справочный характер. Импортные пошлины и таможенные сборы для международных заказов не включены — см. Политику доставки и возврата."
        ),
      ],
    },
    {
      heading: t("6. Pricing errors", "6. Ошибки в ценах"),
      paragraphs: [
        t(
          "In the rare event a product is listed at an incorrect price due to a technical or conversion error, we will contact you before charging the corrected amount, and you may cancel the order at no cost.",
          "В редком случае, если товар указан по неверной цене из-за технической ошибки или ошибки конвертации, мы свяжемся с вами до списания исправленной суммы, и вы сможете бесплатно отменить заказ."
        ),
      ],
    },
  ],
};

export const COOKIES_PAGE: LegalPage = {
  title: t("Cookie Policy", "Политика cookie"),
  updated: "2026-01-15",
  intro: t(
    "This page lists every cookie this site sets and why.",
    "На этой странице перечислены все cookie-файлы, которые использует сайт, и указано их назначение."
  ),
  sections: [
    {
      heading: t("1. What are cookies", "1. Что такое cookie"),
      paragraphs: [
        t(
          "Cookies are small text files stored in your browser that let a site remember information between visits.",
          "Cookie-файлы — это небольшие текстовые файлы, сохраняемые в вашем браузере, которые позволяют сайту запоминать информацию между посещениями."
        ),
      ],
    },
    {
      heading: t("2. Cookies this site uses", "2. Какие cookie использует сайт"),
      paragraphs: [
        t(
          "We set exactly three first-party preference cookies: \"theme\" (remembers your light/dark choice), \"locale\" (remembers your selected language), and \"currency\" (remembers your selected display currency). Each is stored for up to a year and is read only by this site.",
          "Мы используем ровно три собственных (first-party) cookie-файла для хранения настроек: «theme» (запоминает выбор светлой/тёмной темы), «locale» (запоминает выбранный язык) и «currency» (запоминает выбранную валюту отображения). Каждый хранится до одного года и считывается только этим сайтом."
        ),
      ],
    },
    {
      heading: t("3. No third-party tracking cookies", "3. Отсутствие сторонних трекинговых cookie"),
      paragraphs: [
        t(
          "This site does not set analytics, advertising, or third-party tracking cookies, and your cart contents are kept in your browser's local storage rather than a cookie.",
          "Этот сайт не устанавливает аналитические, рекламные или сторонние трекинговые cookie-файлы; содержимое вашей корзины хранится в локальном хранилище браузера (local storage), а не в cookie."
        ),
      ],
    },
    {
      heading: t("4. Managing cookies", "4. Управление cookie"),
      paragraphs: [
        t(
          "You can delete or block cookies through your browser settings at any time. Blocking the preference cookies above simply means the site will forget your theme, language, and currency choice between visits.",
          "Вы можете удалить или заблокировать cookie в настройках браузера в любой момент. Блокировка перечисленных выше cookie означает лишь то, что сайт не будет запоминать выбранную тему, язык и валюту между визитами."
        ),
      ],
    },
    {
      heading: t("5. Changes to this policy", "5. Изменения политики"),
      paragraphs: [
        t(
          "If the cookies this site uses change, this page will be updated accordingly.",
          "Если перечень используемых cookie изменится, эта страница будет обновлена соответствующим образом."
        ),
      ],
    },
  ],
};
