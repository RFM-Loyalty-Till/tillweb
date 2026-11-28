# Till Academy in Arabic: glossary and style

For anyone translating or editing the Arabic guides. The reader is a cashier, waiter, kitchen
hand, manager or owner in a restaurant in the UAE, reading on a phone or the till, often mid-shift.

## Voice

- Modern Standard Arabic, plain and short. No dialect, no formal or literary phrasing.
- Instructions are imperatives addressed to one person: «اضغط»، «اكتب»، «اختر»، «افتح».
- Say exactly what the English says. Do not add facts, steps, warnings or advice. Do not drop any.
- One idea per sentence. Prefer two short sentences to one long one.
- No tashkeel, except a single mark where a word would otherwise be misread.
- Arabic punctuation: «،» and «؟». No dashes (— –). Use a full stop or a colon instead.

## Things on screen

The videos show Till in English. Till also has an Arabic interface, so staff may see either.

- Name a button, tab or field with **Till's own Arabic label**, in «…».
- The **first time** a label appears in a guide, add the English label from the video in
  parentheses after it: `اضغط على «الدفع» (Pay)`. Do the same the first time it appears in
  the steps, because that is where staff compare with the video. After that, Arabic only.
- If Till has no Arabic label for it, write the English label on its own: `اضغط على BUMP`.
- Till's own labels are in the POS dashboard repository, under `src/i18n/locales/en` and
  `src/i18n/locales/ar` (same keys in both). Look the English label up there and use its Arabic;
  do not invent a different word for something Till already names.
- Demo data stays as it appears in the video, in Latin letters: Iced Latte, Banoffee Pie,
  Sara Ahmed, Table 61 (Academy), LUNCH10, ORD-… numbers.

## Numbers and money

- Digits are 0-9, never ٠-٩.
- Money: number first, then «درهم»: `7.00 درهم`. Percentages: `10%`.
- Times in the video stay as shown.

## Brand

| English | Arabic |
| --- | --- |
| Till | Till |
| Till CloudPOS | Till CloudPOS |
| Till Academy | أكاديمية Till |
| POS (the selling screen) | نقطة البيع |
| back office | لوحة الإدارة |

## People

| English | Arabic |
| --- | --- |
| cashier | الكاشير |
| waiter | النادل |
| kitchen staff | طاقم المطبخ |
| manager | المدير |
| owner | المالك |
| staff, staff member | الموظفون، الموظف |
| guest | الضيف |
| customer (a saved person) | العميل |
| supplier | المورّد |

## Core terms

| English | Arabic |
| --- | --- |
| shift | الوردية |
| daily session, the day | الجلسة اليومية، اليوم |
| order | الطلب |
| item (on the menu) | الصنف |
| category | الفئة |
| menu | قائمة الطعام |
| cart | السلة |
| options / modifier group | الإضافات / مجموعة إضافات |
| sizes / variation | الأحجام / الخيارات |
| note | ملاحظة |
| table | الطاولة |
| floor (level) | الطابق |
| floor plan | مخطط الصالة |
| dine-in | تناول داخل المطعم |
| takeaway | الطلب الخارجي |
| delivery | التوصيل |
| bill | الفاتورة |
| receipt | الإيصال |
| payment | الدفع، الدفعة |
| cash | نقدًا، النقد |
| card | البطاقة |
| tip | الإكرامية |
| split (a bill) | تقسيم الفاتورة |
| discount | الخصم |
| void | الإلغاء |
| refund | الاسترداد |
| waste | الهالك |
| stock | المخزون |
| stock count | جرد المخزون |
| purchase (a delivery from a supplier) | عملية الشراء |
| invoice (from a supplier) | فاتورة المورّد |
| cash drawer | درج النقد |
| opening cash, float | النقد الافتتاحي |
| pay in | إيداع نقدي في الدرج |
| paid out, expense | مصروف من الدرج |
| expected cash | النقد المتوقع |
| variance | الفرق |
| report | التقرير |
| Z report | تقرير Z |
| kitchen | المطبخ |
| Kitchen Display | شاشة المطبخ |
| ticket (kitchen) | التذكرة |
| sold out | نفد |
| QR code | رمز QR |
| PIN | الرمز السري (PIN) |
| role | الدور |
| permission | الصلاحية |
| branch | الفرع |
| settings | الإعدادات |
| tap | اضغط على |
| type (text) | اكتب |
| pick, choose | اختر |
| search | ابحث |
| save | احفظ |
| guide (in the Academy) | الدليل |
| step | الخطوة |

Where this table and Till's own label for a **button** differ, the button keeps Till's label and
the running text keeps this table.
