import { Language } from '../types/store';

export const COPY: Record<
  Language,
  {
    brandName: string;
    brandTagline: string;
    navCotton: string;
    navWinter: string;
    navOffers: string;
    bagLabel: string;
    langToggleLabel: string;
    heroEyebrow: string;
    heroHeadline: string;
    heroSubtext: string;
    heroCta: string;
    heroDeliveryNote: string;
    catalogTitle: string;
    catalogSubtitle: string;
    showingCount: (n: number) => string;
    sizesLabel: string;
    orderWhatsapp: string;
    addToBag: string;
    addedFeedback: string;
    soldOut: string;
    outOfStock: string;
    soldOutNotice: string;
    sizeSoldOutNote: string;
    trustTitle: string;
    trust1Title: string;
    trust1Desc: string;
    trust2Title: string;
    trust2Desc: string;
    trust3Title: string;
    trust3Desc: string;
    modalTitle: string;
    modalSubtitle: string;
    selectSize: string;
    selectColor: string;
    selectNeighborhood: string;
    chooseNeighborhoodPlaceholder: string;
    quantityLabel: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    orderPreviewLabel: string;
    sendViaWhatsapp: string;
    addToBagInstead: string;
    closeModal: string;
    validationMissingNeighborhood: string;
    bagTitle: string;
    bagEmptyTitle: string;
    bagEmptyDesc: string;
    bagBrowseBtn: string;
    bagTotal: string;
    bagPriceInquiryNote: string;
    bagCheckoutWhatsapp: string;
    bagClear: string;
    bagRemoveItem: string;
    footerLocationTitle: string;
    footerAddress: string;
    footerHoursTitle: string;
    footerHours: string;
    footerDirectTitle: string;
    footerDirectBtn: string;
    footerSocialTitle: string;
    footerRightsPrefix: string;
    footerRightsBrand: string;
    footerCreditPrefix: string;
    footerCreditBrand: string;
    floatingWhatsappLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  }
> = {
  ar: {
    brandName: 'برونز',
    brandTagline: 'بوتيك البيجامات النسائية — الرقة',
    navCotton: 'بيجامات قطنية',
    navWinter: 'تشكيلة الشتاء',
    navOffers: 'العروض',
    bagLabel: 'حقيبة الطلب',
    langToggleLabel: 'EN',
    heroEyebrow: 'تشكيلة برونز الجديدة · مدينة الرقة',
    heroHeadline: 'أناقة وراحة في كل ليلة — تشكيلة البيجامات النسائية الأحدث في الرقة',
    heroSubtext:
      'اختاري من أرقى موديلات البيجامات والأطقم الشتوية والقطنية بمقاسات شاملة حتى 5XL، مع توصيل سريع لباب منزلك في كافة أحياء مدينة الرقة والدفع عند الاستلام.',
    heroCta: 'تصفحي التشكيلة',
    heroDeliveryNote: 'توصيل خلال ساعتين داخل مدينة الرقة · الدفع عند الاستلام',
    catalogTitle: 'تشكيلة الموسم المختارة',
    catalogSubtitle: 'خامات لطيفة على البشرة وقصّات مريحة تناسب ذوقك في كل الفصول',
    showingCount: (n) => `${n} موديلات متوفرة`,
    sizesLabel: 'المقاسات المتوفرة',
    orderWhatsapp: 'اطلبي عبر واتساب',
    addToBag: 'أضيفي للحقيبة',
    addedFeedback: 'تمت الإضافة',
    soldOut: 'نفذت الكمية',
    outOfStock: 'غير متوفر',
    soldOutNotice: 'عذراً، نفذت كمية هذا الموديل حالياً',
    sizeSoldOutNote: 'المقاسات المشطوبة غير متوفرة حالياً',
    trustTitle: 'لماذا تتسوقين من برونز؟',
    trust1Title: 'خامات قطنية 100% ومريحة',
    trust1Desc: 'ننتقي أقمشة قطنية ومودال وستان عالية الجودة تحافظ على نعومتها ولونها بعد الغسيل.',
    trust2Title: 'توصيل سريع ضمن مدينة الرقة',
    trust2Desc: 'مندوبونا يغطون شارع تل أبيض، المشلب، الرميلة، الدرعية وكافة أحياء الرقة يومياً.',
    trust3Title: 'الدفع عند الاستلام',
    trust3Desc: 'عايني طلبك وتأكدي من المقاس والخامة عند الاستلام بكل راحة واطمئنان.',
    modalTitle: 'تأكيد الطلب السريع عبر واتساب',
    modalSubtitle: 'حددي المقاس واللون والحي ليتم تجهيز رسالة طلبك مباشرة',
    selectSize: 'اختاري المقاس',
    selectColor: 'اختاري اللون',
    selectNeighborhood: 'الحي في مدينة الرقة',
    chooseNeighborhoodPlaceholder: 'اختاري الحي للتوصيل...',
    quantityLabel: 'الكمية',
    customerNameLabel: 'الاسم (اختياري)',
    customerNamePlaceholder: 'مثال: سارة المحمد',
    notesLabel: 'ملاحظات إضافية للعنوان (اختياري)',
    notesPlaceholder: 'اسم الشارع أو أقرب نقطة دالة...',
    orderPreviewLabel: 'ملخص رسالة الواتساب',
    sendViaWhatsapp: 'إرسال الطلب عبر واتساب',
    addToBagInstead: 'أضيفي للحقيبة لطلب أكثر من قطعة',
    closeModal: 'إغلاق',
    validationMissingNeighborhood: 'يرجى اختيار الحي داخل الرقة لإتمام رسالة الطلب',
    bagTitle: 'حقيبة الطلبات',
    bagEmptyTitle: 'حقيبتك فارغة حالياً',
    bagEmptyDesc: 'أضيفي الموديلات التي أعجبتك لإرسال طلب مجمّع عبر واتساب بخطوة واحدة.',
    bagBrowseBtn: 'تصفحي البيجامات',
    bagTotal: 'إجمالي القطع',
    bagPriceInquiryNote: 'تأكيد التوفر والتوصيل عبر واتساب',
    bagCheckoutWhatsapp: 'إرسال الحقيبة عبر واتساب',
    bagClear: 'إفراغ الحقيبة',
    bagRemoveItem: 'حذف القطعة',
    footerLocationTitle: 'موقع البوتيك',
    footerAddress: 'الرقة — خلف عبارة الدرويش، مقابل حديقة الرشيد',
    footerHoursTitle: 'أوقات العمل',
    footerHours: 'يومياً من 10:00 صباحاً حتى 10:00 مساءً',
    footerDirectTitle: 'الطلب والاستفسار المباشر',
    footerDirectBtn: 'تواصلي معنا عبر واتساب',
    footerSocialTitle: 'تابعينا على المنصات',
    footerRightsPrefix: 'جميع الحقوق محفوظة © 2026',
    footerRightsBrand: 'قيد للحلول التقنية (Qayd Tech Studio)',
    footerCreditPrefix: 'تصميم وتطوير:',
    footerCreditBrand: 'قيد للحلول التقنية',
    floatingWhatsappLabel: 'تواصلي عبر واتساب',
    menuOpenLabel: 'فتح القائمة',
    menuCloseLabel: 'إغلاق القائمة',
  },
  en: {
    brandName: 'Bronz',
    brandTagline: 'Women’s Loungewear Boutique — Raqqa',
    navCotton: 'Cotton Pajamas',
    navWinter: 'Winter Collection',
    navOffers: 'Offers',
    bagLabel: 'Order Bag',
    langToggleLabel: 'عربي',
    heroEyebrow: 'Bronz New Collection · Raqqa City',
    heroHeadline: 'Elegance & Comfort Every Night — Raqqa’s Latest Women’s Sleepwear',
    heroSubtext:
      'Discover curated velvet, cotton fleece, and cozy winter sets in inclusive sizes up to 5XL, with fast local delivery across Raqqa neighborhoods and cash on delivery.',
    heroCta: 'Explore Collection',
    heroDeliveryNote: '2-hour express delivery in Raqqa · Cash on delivery',
    catalogTitle: 'Curated Seasonal Collection',
    catalogSubtitle: 'Breathable, skin-gentle fabrics and flattering fits for every season',
    showingCount: (n) => `${n} styles available`,
    sizesLabel: 'Available Sizes',
    orderWhatsapp: 'Order via WhatsApp',
    addToBag: 'Add to Bag',
    addedFeedback: 'Added',
    soldOut: 'Sold Out',
    outOfStock: 'Out of Stock',
    soldOutNotice: 'Sorry, this item is currently sold out',
    sizeSoldOutNote: 'Crossed-out sizes are currently out of stock',
    trustTitle: 'Why Shop With Bronz?',
    trust1Title: '100% Comfortable Fabrics',
    trust1Desc: 'Carefully sourced combed cotton, modal, and soft satin that stay smooth wash after wash.',
    trust2Title: 'Fast Delivery in Raqqa',
    trust2Desc: 'Daily couriers covering Tal Abyad St, Al-Mishlab, Al-Rumaila, Al-Diriyya, and city center.',
    trust3Title: 'Cash on Delivery',
    trust3Desc: 'Inspect your order at your doorstep and pay conveniently in cash upon delivery.',
    modalTitle: 'Quick WhatsApp Order',
    modalSubtitle: 'Pick your size, color, and Raqqa neighborhood to pre-fill your order message',
    selectSize: 'Select Size',
    selectColor: 'Select Color',
    selectNeighborhood: 'Raqqa Neighborhood',
    chooseNeighborhoodPlaceholder: 'Choose delivery neighborhood...',
    quantityLabel: 'Quantity',
    customerNameLabel: 'Name (optional)',
    customerNamePlaceholder: 'e.g. Sara Al-Mohammad',
    notesLabel: 'Address Landmark / Notes (optional)',
    notesPlaceholder: 'Street name or nearest landmark...',
    orderPreviewLabel: 'WhatsApp Message Preview',
    sendViaWhatsapp: 'Send Order on WhatsApp',
    addToBagInstead: 'Add to bag to order multiple items',
    closeModal: 'Close',
    validationMissingNeighborhood: 'Please select a Raqqa neighborhood to generate your order',
    bagTitle: 'Order Bag',
    bagEmptyTitle: 'Your bag is currently empty',
    bagEmptyDesc: 'Add your favorite sets here to send one combined order via WhatsApp.',
    bagBrowseBtn: 'Browse Sleepwear',
    bagTotal: 'Total Items',
    bagPriceInquiryNote: 'Availability & delivery confirmed via WhatsApp',
    bagCheckoutWhatsapp: 'Send Bag via WhatsApp',
    bagClear: 'Clear Bag',
    bagRemoveItem: 'Remove item',
    footerLocationTitle: 'Boutique Location',
    footerAddress: 'Raqqa — Behind Darwish Underpass, opposite Al-Rashid Park',
    footerHoursTitle: 'Opening Hours',
    footerHours: 'Daily, 10:00 AM – 10:00 PM',
    footerDirectTitle: 'Direct Order & Support',
    footerDirectBtn: 'Chat on WhatsApp',
    footerSocialTitle: 'Follow Us',
    footerRightsPrefix: 'All Rights Reserved © 2026',
    footerRightsBrand: 'Qayd Tech Studio',
    footerCreditPrefix: 'Designed & Developed by',
    footerCreditBrand: 'Qayd Tech Studio — قيد للحلول التقنية',
    floatingWhatsappLabel: 'Order on WhatsApp',
    menuOpenLabel: 'Open menu',
    menuCloseLabel: 'Close menu',
  },
};
