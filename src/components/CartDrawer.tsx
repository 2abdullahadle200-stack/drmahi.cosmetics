import React, { useEffect, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  Truck,
  Tag,
  ArrowLeft,
  Pencil,
  AlertCircle,
  MapPin,
  Store,
  Loader2,
  ClipboardCheck,
  PackageCheck,
} from 'lucide-react';
import { BRAND_CONFIG, UI_COPY } from '../data/storeData';
import { CartItem, Language, OrderRecord, Product } from '../types/store';
import { ProductArt } from './PharmacyArt';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  items: CartItem[];
  products: Product[];
  onUpdateQty: (productId: string, nextQty: number) => void;
  onClearCart: () => void;
  onRestoreCartItems?: (items: CartItem[]) => void;
  onBrowseOffers: () => void;
  onOrderPlaced: (order: OrderRecord) => void;
  onOrderUpdated?: (order: OrderRecord) => void;
}

type CartStep = 'cart' | 'checkout' | 'processing' | 'success';

type FormFieldErrors = Partial<Record<'name' | 'phone' | 'city' | 'address', string>>;

const toWesternDigits = (value: string) =>
  value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));

const hasExcessiveRepeats = (value: string, count = 4) => {
  const re = new RegExp(`(.)\\1{${count - 1},}`);
  return re.test(value);
};

const PROMO_RATES: Record<string, number> = {
  MAHI10: 10,
  MAHI20: 20,
  MAHI50: 50,
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  lang,
  items,
  products,
  onUpdateQty,
  onClearCart,
  onRestoreCartItems,
  onBrowseOffers,
  onOrderPlaced,
  onOrderUpdated,
}) => {
  const [step, setStep] = useState<CartStep>('cart');
  const [fulfillmentType, setFulfillmentType] = useState<'delivery' | 'pickup'>('delivery');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [appliedPromoPercent, setAppliedPromoPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '' });
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [pendingIsEdit, setPendingIsEdit] = useState(false);
  const [prepStage, setPrepStage] = useState(0);
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [confirmBlockedMsg, setConfirmBlockedMsg] = useState(false);

  useEffect(() => {
    if (step !== 'processing') return;
    setPrepStage(0);
    const t1 = window.setTimeout(() => setPrepStage(1), 650);
    const t2 = window.setTimeout(() => setPrepStage(2), 1400);
    const t3 = window.setTimeout(() => setPrepStage(3), 2150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [step, lastOrder?.id]);

  if (!open) return null;

  const detailedItems = items
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { product, quantity: ci.quantity } : null;
    })
    .filter((entry): entry is { product: Product; quantity: number } => Boolean(entry));

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const discount = promoApplied ? subtotal * (appliedPromoPercent / 100) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const freeDeliveryUnlocked = afterDiscount >= BRAND_CONFIG.freeDeliveryThreshold;
  const delivery =
    fulfillmentType === 'pickup' || detailedItems.length === 0 || freeDeliveryUnlocked
      ? 0
      : BRAND_CONFIG.deliveryFee;
  const total = afterDiscount + delivery;
  const remainingForFree = Math.max(0, BRAND_CONFIG.freeDeliveryThreshold - afterDiscount);
  const progressPct = Math.min(100, (afterDiscount / BRAND_CONFIG.freeDeliveryThreshold) * 100);

  const fmt = (v: number) => v.toFixed(v % 1 === 0 ? 0 : 1);

  const applyPromoCode = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoApplied(false);
      setAppliedPromoCode('');
      setAppliedPromoPercent(0);
      setPromoError(
        lang === 'ar' ? 'اكتبي كود الخصم أولاً' : 'Please enter a promo code first'
      );
      return;
    }
    const rate = PROMO_RATES[code];
    if (rate) {
      setPromoApplied(true);
      setAppliedPromoCode(code);
      setAppliedPromoPercent(rate);
      setPromoInput(code);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setAppliedPromoCode('');
      setAppliedPromoPercent(0);
      setPromoError(
        lang === 'ar' ? 'الكود غير متاح حالياً' : 'Promo code is not active'
      );
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    applyPromoCode();
  };

  const ORDER_SEQ_KEY = 'drmahi_order_seq';

  const getNextOrderNumber = () => {
    try {
      const saved = parseInt(localStorage.getItem(ORDER_SEQ_KEY) ?? '1000', 10);
      const current = Number.isFinite(saved) && saved >= 1000 ? saved : 1000;
      const next = current + 1;
      localStorage.setItem(ORDER_SEQ_KEY, String(next));
      return next;
    } catch {
      return 1001;
    }
  };

  const validateCheckoutForm = (): FormFieldErrors => {
    const next: FormFieldErrors = {};

    const cleanName = form.name.trim().replace(/\s+/g, ' ');
    const nameWords = cleanName.split(' ').filter(Boolean);
    const validNameChars = /^[\p{L}\s'-]+$/u.test(cleanName);
    if (!cleanName) {
      next.name = lang === 'ar' ? 'من فضلك اكتبي اسمك بالكامل' : 'Please enter your full name';
    } else if (!validNameChars) {
      next.name =
        lang === 'ar'
          ? 'الاسم يجب أن يحتوي على حروف فقط بدون أرقام أو رموز'
          : 'Name must contain letters only without numbers or symbols';
    } else if (nameWords.length < 2 || nameWords.some((w) => w.length < 2)) {
      next.name =
        lang === 'ar'
          ? 'اكتبي الاسم الثنائي الصحيح (الاسم الأول واسم العائلة)'
          : 'Please enter your full first and last name';
    } else if (hasExcessiveRepeats(cleanName.replace(/\s+/g, ''), 3)) {
      next.name =
        lang === 'ar'
          ? 'من فضلك اكتبي اسماً حقيقياً واضحاً'
          : 'Please enter a real, valid name';
    }

    const cleanPhone = toWesternDigits(form.phone).replace(/[\s\-()]/g, '');
    if (!cleanPhone) {
      next.phone =
        lang === 'ar' ? 'من فضلك أدخلي رقم الموبايل' : 'Please enter your mobile number';
    } else if (!/^01[0125]\d{8}$/.test(cleanPhone)) {
      next.phone =
        lang === 'ar'
          ? 'رقم موبايل غير صحيح — يجب أن يتكون من 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015'
          : 'Enter a valid 11-digit Egyptian mobile (010, 011, 012, or 015)';
    } else if (hasExcessiveRepeats(cleanPhone.slice(2), 5)) {
      next.phone =
        lang === 'ar'
          ? 'الرقم يبدو غير حقيقي، يرجى إدخال رقم موبايل صحيح للتواصل'
          : 'This phone number looks invalid — please enter a real mobile number';
    }

    if (fulfillmentType === 'delivery') {
      const cleanCity = form.city.trim().replace(/\s+/g, ' ');
      if (!cleanCity || cleanCity.length < 3) {
        next.city =
          lang === 'ar'
            ? 'من فضلك اكتبي المدينة أو المحافظة بشكل صحيح'
            : 'Please enter a valid city or governorate';
      } else if (!/^[\p{L}\s'-]+$/u.test(cleanCity) || hasExcessiveRepeats(cleanCity, 3)) {
        next.city =
          lang === 'ar' ? 'اكتبي اسم مدينة صحيح' : 'Please enter a valid city name';
      }

      const cleanAddress = form.address.trim().replace(/\s+/g, ' ');
      const addrWords = cleanAddress.split(' ').filter(Boolean);
      if (!cleanAddress || cleanAddress.length < 8 || addrWords.length < 2) {
        next.address =
          lang === 'ar'
            ? 'اكتبي العنوان بالتفصيل (اسم الشارع + علامة مميزة أو رقم العمارة)'
            : 'Please enter a full address (street name & building/landmark)';
      } else if (hasExcessiveRepeats(cleanAddress.replace(/\s+/g, ''), 4)) {
        next.address =
          lang === 'ar'
            ? 'من فضلك اكتبي عنواناً واضحاً وصحيحاً للتوصيل'
            : 'Please enter a clear, real delivery address';
      }
    }

    return next;
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanPhone = toWesternDigits(form.phone).replace(/[\s\-()]/g, '');
    const orderId = editingOrderId ?? `ORD-${getNextOrderNumber()}`;
    const order: OrderRecord = {
      id: orderId,
      date: new Date().toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: form.name.trim().replace(/\s+/g, ' '),
      phone: cleanPhone,
      city:
        fulfillmentType === 'pickup'
          ? lang === 'ar'
            ? 'المنصورة'
            : 'Mansoura'
          : form.city.trim().replace(/\s+/g, ' '),
      address:
        fulfillmentType === 'pickup'
          ? lang === 'ar'
            ? 'حجز واستلام من الفرع'
            : 'Branch Pickup'
          : form.address.trim().replace(/\s+/g, ' '),
      fulfillmentType,
      promoCode: promoApplied ? appliedPromoCode : undefined,
      items: detailedItems,
      subtotal,
      discount,
      delivery,
      total,
    };

    setLastOrder(order);
    setPendingIsEdit(Boolean(editingOrderId));
    setWhatsappSent(false);
    setConfirmBlockedMsg(false);
    setStep('processing');
  };

  const handleFinalizeBooking = () => {
    if (!lastOrder) return;
    if (!whatsappSent) {
      setConfirmBlockedMsg(true);
      return;
    }
    if (pendingIsEdit && onOrderUpdated) {
      onOrderUpdated(lastOrder);
    } else {
      onOrderPlaced(lastOrder);
    }
    setPendingIsEdit(false);
    setEditingOrderId(null);
    setConfirmBlockedMsg(false);
    onClearCart();
    setStep('success');
  };

  const handleEditOrderDetails = () => {
    if (!lastOrder) return;
    setEditingOrderId(lastOrder.id);
    const prevType = lastOrder.fulfillmentType ?? 'delivery';
    setFulfillmentType(prevType);
    setForm({
      name: lastOrder.customerName,
      phone: lastOrder.phone,
      city: prevType === 'pickup' ? '' : lastOrder.city,
      address: prevType === 'pickup' ? '' : lastOrder.address,
    });
    if (lastOrder.promoCode && PROMO_RATES[lastOrder.promoCode]) {
      setPromoApplied(true);
      setAppliedPromoCode(lastOrder.promoCode);
      setAppliedPromoPercent(PROMO_RATES[lastOrder.promoCode]);
      setPromoInput(lastOrder.promoCode);
    }
    if (onRestoreCartItems) {
      onRestoreCartItems(
        lastOrder.items.map((entry) => ({
          productId: entry.product.id,
          quantity: entry.quantity,
        }))
      );
    }
    setErrors({});
    setWhatsappSent(false);
    setConfirmBlockedMsg(false);
    setStep('checkout');
  };

  const clearFieldError = (field: keyof FormFieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildWhatsappInvoice = (order: OrderRecord) => {
    const itemsLines = order.items
      .map(
        (entry, idx) =>
          lang === 'ar'
            ? `${idx + 1}. ${entry.product.name.ar}\n   • البراند: ${entry.product.brand} (${entry.product.sizeLabel})\n   • الكمية: ${entry.quantity} × ${fmt(entry.product.price)} ج.م = ${fmt(entry.product.price * entry.quantity)} ج.م`
            : `${idx + 1}. ${entry.product.name.en}\n   • Brand: ${entry.product.brand} (${entry.product.sizeLabel})\n   • Qty: ${entry.quantity} × ${fmt(entry.product.price)} EGP = ${fmt(entry.product.price * entry.quantity)} EGP`
      )
      .join('\n\n');

    const totalPieces = order.items.reduce((sum, entry) => sum + entry.quantity, 0);
    const isPickup = order.fulfillmentType === 'pickup';
    const orderPromoRate = order.promoCode ? PROMO_RATES[order.promoCode] ?? appliedPromoPercent : 0;

    if (lang === 'ar') {
      return [
        `✨ *تم الطلب بنجاح — د. ماهي كوزماتيكس* ✨`,
        `━━━━━━━━━━━━━━━━━━`,
        `🧾 *رقم الطلب:* #${order.id.replace('ORD-', '')}`,
        `📅 *التاريخ:* ${order.date}`,
        `📦 *طريقة الاستلام:* ${isPickup ? 'حجز واستلام من الفرع' : 'توصيل لباب البيت'}`,
        ``,
        `👤 *بيانات العميلة:*`,
        `• الاسم: ${order.customerName}`,
        `• الموبايل: ${order.phone}`,
        isPickup
          ? `• الفرع: المنصورة — حي الجامعة (بجوار مسجد الصباحي الشارع المقابل لكاو اند مانكي)`
          : `• المدينة / المحافظة: ${order.city}`,
        isPickup ? null : `• العنوان بالتفصيل: ${order.address}`,
        ``,
        `🛍️ *المنتجات المطلوبة (${totalPieces} قطعة):*`,
        itemsLines,
        ``,
        `━━━━━━━━━━━━━━━━━━`,
        `💰 *ملخص الفاتورة:*`,
        `• المجموع الفرعي: ${fmt(order.subtotal)} ج.م`,
        order.promoCode
          ? `• كود الخصم: ${order.promoCode} (-${orderPromoRate}%)`
          : null,
        order.discount > 0 ? `• قيمة الخصم: -${fmt(order.discount)} ج.م` : null,
        `• الشحن: ${isPickup ? 'استلام من الفرع (مجاني)' : order.delivery === 0 ? 'يُحدد عند التأكيد' : `${fmt(order.delivery)} ج.م`}`,
        `• *الإجمالي النهائي:* ${fmt(order.total)} ج.م`,
        `━━━━━━━━━━━━━━━━━━`,
        `شكراً لاختيارك *د. ماهي كوزماتيكس* 🎀`,
        isPickup
          ? `بانتظار تأكيد حجز الأوردر وتحضيره قبل وصولك للاستلام من الفرع 💖`
          : `بانتظار تأكيد الأوردر وتفاصيل التوصيل 💖`,
      ]
        .filter((line): line is string => line !== null)
        .join('\n');
    }

    return [
      `✨ *Order Placed — Dr. Mahi Cosmetics* ✨`,
      `━━━━━━━━━━━━━━━━━━`,
      `🧾 *Order No:* #${order.id.replace('ORD-', '')}`,
      `📅 *Date:* ${order.date}`,
      `📦 *Fulfillment:* ${isPickup ? 'Branch Pickup' : 'Home Delivery'}`,
      ``,
      `👤 *Customer Details:*`,
      `• Name: ${order.customerName}`,
      `• Phone: ${order.phone}`,
      isPickup
        ? `• Branch: Mansoura — Hay El-Gameaa (next to El-Sabahy Mosque, opp. Cow & Monkey)`
        : `• City: ${order.city}`,
      isPickup ? null : `• Address: ${order.address}`,
      ``,
      `🛍️ *Items (${totalPieces} pcs):*`,
      itemsLines,
      ``,
      `━━━━━━━━━━━━━━━━━━`,
      `💰 *Summary:*`,
      `• Subtotal: ${fmt(order.subtotal)} EGP`,
      order.promoCode
        ? `• Promo Code: ${order.promoCode} (-${orderPromoRate}%)`
        : null,
      order.discount > 0 ? `• Discount: -${fmt(order.discount)} EGP` : null,
      `• Delivery: ${isPickup ? 'Branch Pickup (Free)' : order.delivery === 0 ? 'TBD upon confirmation' : `${fmt(order.delivery)} EGP`}`,
      `• *Final Total:* ${fmt(order.total)} EGP`,
      `━━━━━━━━━━━━━━━━━━`,
      `Thank you for shopping with *Dr. Mahi Cosmetics* 🎀`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  };

  const handleClose = () => {
    if (step === 'success' || step === 'processing') {
      setStep('cart');
      setFulfillmentType('delivery');
      setPromoApplied(false);
      setAppliedPromoCode('');
      setAppliedPromoPercent(0);
      setPromoInput('');
      setPromoError('');
      setEditingOrderId(null);
      setPendingIsEdit(false);
      setWhatsappSent(false);
      setConfirmBlockedMsg(false);
      setErrors({});
    }
    onClose();
  };

  const inputClass = (hasError: boolean) =>
    `w-full h-10 px-3.5 rounded-lg border text-sm transition-all focus:outline-none ${
      hasError
        ? 'border-[#C82E5B] bg-[#FFF5F8] focus:border-[#C82E5B] focus:ring-2 focus:ring-[#C82E5B]/20'
        : 'border-neutral-300 bg-white focus:border-[#B54268] focus:ring-2 focus:ring-[#B54268]/15'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={handleClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] animate-fade cursor-pointer"
      />

      {/* Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full max-h-[100dvh] shadow-2xl flex flex-col overflow-hidden animate-fade">
        {/* Header */}
        <div className="shrink-0 px-5 py-4 border-b border-neutral-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="p-1.5 -ms-1.5 rounded-full hover:bg-neutral-100 text-neutral-700 cursor-pointer"
                aria-label={UI_COPY.backToCart[lang]}
              >
                <ArrowLeft className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            )}
            <h2 className="text-base font-bold text-neutral-900">
              {step === 'cart' && UI_COPY.yourCart[lang]}
              {step === 'checkout' && UI_COPY.checkoutTitle[lang]}
              {step === 'processing' &&
                (lang === 'ar' ? 'جارٍ تجهيز وطلب الأوردر' : 'Preparing Your Order')}
              {step === 'success' && (lang === 'ar' ? 'تم الحجز بنجاح' : 'Booking Confirmed')}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={UI_COPY.close[lang]}
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Content */}
        {step === 'cart' && (
          <>
            {detailedItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-neutral-900">{UI_COPY.emptyCart[lang]}</h3>
                <p className="text-xs text-neutral-500 mt-2 leading-relaxed max-w-xs">
                  {UI_COPY.emptyCartSub[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onBrowseOffers();
                  }}
                  className="mt-5 px-6 py-2.5 rounded-full bg-[#B54268] text-white text-xs font-semibold hover:bg-[#8F2D4E] transition-colors cursor-pointer"
                >
                  {UI_COPY.browseOffers[lang]}
                </button>
              </div>
            ) : (
              <>
                {/* Trial Pricing Notice */}
                <div className="px-5 py-3 bg-[#FDF2F6]/80 border-b border-rose-100">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8F2D4E]">
                    <Truck className="w-4 h-4 shrink-0" />
                    <span>
                      {subtotal === 0
                        ? UI_COPY.freeDeliveryUnlocked[lang]
                        : freeDeliveryUnlocked
                        ? UI_COPY.freeDeliveryUnlocked[lang]
                        : lang === 'ar'
                        ? `أضيفي ${fmt(remainingForFree)} ج.م للحصول على توصيل مجاني`
                        : `Add ${fmt(remainingForFree)} EGP more for free delivery`}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-rose-200/70 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B54268] rounded-full transition-all duration-300"
                      style={{ width: `${subtotal === 0 ? 100 : progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain cart-scroll px-5 divide-y divide-neutral-100">
                  {detailedItems.map(({ product, quantity }) => (
                    <div key={product.id} className="py-4 flex gap-3.5">
                      <div className="w-18 h-18 rounded-xl border border-neutral-200 bg-white overflow-hidden shrink-0 flex items-center justify-center">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name[lang]}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center"
                          />
                        ) : (
                          <ProductArt variant={product.art} className="w-full h-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-semibold text-neutral-900 leading-snug line-clamp-2">
                            {product.name[lang]}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 0)}
                            aria-label="Remove item"
                            className="p-1 text-neutral-400 hover:text-[#B54268] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-neutral-500 mt-0.5">{product.brand}</p>
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="flex items-center border border-neutral-200 rounded-lg overflow-hidden h-8">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, quantity - 1)}
                              className="w-7 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                              aria-label="Decrease"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-bold tabular-nums">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, quantity + 1)}
                              className="w-7 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                              aria-label="Increase"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-xs font-bold text-[#B54268] tabular-nums">
                            {fmt(product.price * quantity)} {UI_COPY.currency[lang]}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary Footer */}
                <div className="border-t border-neutral-200 p-5 bg-[#FAFAFA] space-y-3">
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <div className="flex-1 flex items-center bg-white border border-neutral-200 rounded-lg px-3 h-9">
                      <Tag className="w-3.5 h-3.5 text-neutral-400 me-2 shrink-0" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          if (promoError) setPromoError('');
                        }}
                        placeholder={UI_COPY.promoPlaceholder[lang]}
                        className="w-full text-xs focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 h-9 rounded-lg bg-[#331420] text-white text-xs font-semibold hover:bg-[#B54268] transition-colors cursor-pointer shrink-0"
                    >
                      {UI_COPY.apply[lang]}
                    </button>
                  </form>
                  {promoError && <p className="text-[11px] text-[#C82E5B] font-medium">{promoError}</p>}
                  {promoApplied && (
                    <p className="text-[11px] font-semibold text-emerald-700">
                      {lang === 'ar'
                        ? `تم تطبيق كود الخصم ${appliedPromoCode} (-${appliedPromoPercent}%) بنجاح`
                        : `Promo code ${appliedPromoCode} (-${appliedPromoPercent}%) applied`}
                    </p>
                  )}

                  <div className="space-y-1.5 text-xs pt-1">
                    <div className="flex justify-between text-neutral-600">
                      <span>{UI_COPY.subtotal[lang]}</span>
                      <span className="tabular-nums font-medium">
                        {fmt(subtotal)} {UI_COPY.currency[lang]}
                      </span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-emerald-700 font-medium">
                        <span>
                          {UI_COPY.discount[lang]} ({appliedPromoCode})
                        </span>
                        <span className="tabular-nums">
                          {discount > 0
                            ? `-${fmt(discount)} ${UI_COPY.currency[lang]}`
                            : `-${appliedPromoPercent}%`}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-600">
                      <span>{UI_COPY.delivery[lang]}</span>
                      <span className="tabular-nums font-medium">
                        {delivery === 0 ? UI_COPY.free[lang] : `${fmt(delivery)} ${UI_COPY.currency[lang]}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-neutral-900 pt-2 border-t border-neutral-200">
                      <span>{UI_COPY.total[lang]}</span>
                      <span className="text-[#B54268] tabular-nums">
                        {fmt(total)} {UI_COPY.currency[lang]}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full h-11 rounded-full bg-[#B54268] hover:bg-[#8F2D4E] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    {UI_COPY.proceedCheckout[lang]}
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* Checkout Form with Smooth Visible Scrollbar & Strict Friendly Inline Validation */}
        {step === 'checkout' && (
          <form onSubmit={handleConfirmOrder} noValidate className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain cart-scroll p-5 space-y-3.5">
              {editingOrderId && (
                <div className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-800">
                  {lang === 'ar'
                    ? `تعديل بيانات الطلب رقم #${editingOrderId.replace('ORD-', '')}`
                    : `Editing details for Order #${editingOrderId.replace('ORD-', '')}`}
                </div>
              )}

              {/* Fulfillment Method Toggle: Home Delivery vs Branch Pickup */}
              <div>
                <p className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  {lang === 'ar' ? 'طريقة الاستلام' : 'Fulfillment Method'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`flex items-center justify-center gap-1.5 h-10 px-2 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                      fulfillmentType === 'delivery'
                        ? 'bg-[#FDF2F6] border-[#B54268] text-[#8F2D4E] ring-1 ring-[#B54268]/30'
                        : 'bg-white border-neutral-200 text-neutral-600 hover:border-rose-200'
                    }`}
                  >
                    <Truck className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {lang === 'ar' ? 'توصيل لباب البيت' : 'Home Delivery'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFulfillmentType('pickup');
                      setErrors((prev) => ({ ...prev, city: undefined, address: undefined }));
                    }}
                    className={`flex items-center justify-center gap-1.5 h-10 px-2 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                      fulfillmentType === 'pickup'
                        ? 'bg-[#FDF2F6] border-[#B54268] text-[#8F2D4E] ring-1 ring-[#B54268]/30'
                        : 'bg-white border-neutral-200 text-neutral-600 hover:border-rose-200'
                    }`}
                  >
                    <Store className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {lang === 'ar' ? 'استلام من الفرع' : 'Branch Pickup'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {UI_COPY.fullName[lang]} *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    clearFieldError('name');
                  }}
                  placeholder={lang === 'ar' ? 'الاسم بالكامل' : 'Name'}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#C82E5B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Egyptian Phone */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {UI_COPY.phone[lang]} *
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    clearFieldError('phone');
                  }}
                  placeholder="01xxxxxxxxx"
                  className={`${inputClass(Boolean(errors.phone))} ${lang === 'ar' ? 'text-right' : ''}`}
                />
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#C82E5B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {fulfillmentType === 'delivery' ? (
                <>
                  {/* City */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      {UI_COPY.city[lang]} *
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => {
                        setForm({ ...form, city: e.target.value });
                        clearFieldError('city');
                      }}
                      placeholder=""
                      className={inputClass(Boolean(errors.city))}
                    />
                    {errors.city && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#C82E5B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>

                  {/* Street Address */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      {UI_COPY.address[lang]} *
                    </label>
                    <textarea
                      rows={2}
                      value={form.address}
                      onChange={(e) => {
                        setForm({ ...form, address: e.target.value });
                        clearFieldError('address');
                      }}
                      placeholder=""
                      className={`w-full p-3 rounded-lg border text-sm transition-all resize-none focus:outline-none ${
                        errors.address
                          ? 'border-[#C82E5B] bg-[#FFF5F8] focus:border-[#C82E5B] focus:ring-2 focus:ring-[#C82E5B]/20'
                          : 'border-neutral-300 bg-white focus:border-[#B54268] focus:ring-2 focus:ring-[#B54268]/15'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#C82E5B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#FDF2F6]/70 border border-rose-200/80 flex items-start gap-2.5 text-xs">
                  <MapPin className="w-4 h-4 text-[#B54268] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#8F2D4E]">
                      {lang === 'ar' ? 'تحضير الأوردر واستلام من الفرع' : 'Prepared for Branch Pickup'}
                    </p>
                    <p className="text-[#4A2B38] leading-relaxed">
                      {lang === 'ar'
                        ? 'نحضر طلبك قبل وصولك ليكون جاهزاً فور تشريفك — المنصورة، حي الجامعة (بجوار مسجد الصباحي الشارع المقابل لكاو اند مانكي)'
                        : 'We prepare your order before you arrive — Mansoura, Hay El-Gameaa (next to El-Sabahy Mosque, opp. Cow & Monkey)'}
                    </p>
                  </div>
                </div>
              )}

              {/* Promo Code Inside Checkout */}
              <div className="pt-1">
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {lang === 'ar' ? 'كود الخصم (إن وجد)' : 'Promo Code (Optional)'}
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center bg-white border border-neutral-300 rounded-lg px-3 h-9 focus-within:border-[#B54268]">
                    <Tag className="w-3.5 h-3.5 text-neutral-400 me-2 shrink-0" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError('');
                      }}
                      placeholder={UI_COPY.promoPlaceholder[lang]}
                      className="w-full text-xs focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyPromoCode}
                    className="px-4 h-9 rounded-lg bg-[#331420] text-white text-xs font-semibold hover:bg-[#B54268] transition-colors cursor-pointer shrink-0"
                  >
                    {UI_COPY.apply[lang]}
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1 text-[11px] text-[#C82E5B] font-medium">{promoError}</p>
                )}
                {promoApplied && (
                  <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                    {lang === 'ar'
                      ? `مفعّل: كود ${appliedPromoCode} (خصم ${appliedPromoPercent}%)`
                      : `Active: ${appliedPromoCode} (${appliedPromoPercent}% off)`}
                  </p>
                )}
              </div>

              <div className="p-3 rounded-xl bg-[#FDF2F6] border border-rose-100 text-[11px] text-neutral-700">
                <p className="font-bold text-[#B54268]">
                  {lang === 'ar' ? 'تأكيد الطلب عبر واتساب' : 'WhatsApp Order Confirmation'}
                </p>
                <p className="mt-0.5 leading-relaxed">
                  {lang === 'ar'
                    ? fulfillmentType === 'pickup'
                      ? 'بعد تسجيل الطلب سيتم إرسال تفاصيله كاملة لتأكيد حجزك بالفرع.'
                      : 'بعد تسجيل الطلب سيتم إرسال تفاصيله كاملة للتأكيد وتحديد موعد التوصيل مباشرة.'
                    : fulfillmentType === 'pickup'
                    ? 'Once confirmed, your order details will be ready to send on WhatsApp for branch pickup.'
                    : 'Once confirmed, your full order invoice is ready to send on WhatsApp to schedule delivery.'}
                </p>
              </div>
            </div>

            <div className="shrink-0 p-4 border-t border-neutral-200 bg-[#FAFAFA] space-y-2">
              {promoApplied && (
                <div className="flex justify-between text-xs font-semibold text-emerald-700">
                  <span>
                    {lang === 'ar' ? 'كود الخصم' : 'Promo Code'} ({appliedPromoCode})
                  </span>
                  <span>-{appliedPromoPercent}%</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-neutral-900">
                <span>{UI_COPY.total[lang]}</span>
                <span className="text-[#B54268] tabular-nums">
                  {fmt(total)} {UI_COPY.currency[lang]}
                </span>
              </div>
              <button
                type="submit"
                className="w-full h-11 rounded-full bg-[#B54268] hover:bg-[#8F2D4E] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {editingOrderId
                  ? lang === 'ar'
                    ? 'حفظ التعديلات'
                    : 'Save Changes'
                  : UI_COPY.confirmOrder[lang]}
              </button>
            </div>
          </form>
        )}

        {/* Live Preparing / Order Details Stage — WhatsApp Send Required BEFORE Booking Confirmation */}
        {step === 'processing' && lastOrder && (
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain cart-scroll p-4 sm:p-5">
            <div className="w-full max-w-full min-w-0 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center mb-2.5 ring-4 ring-rose-100/70 shrink-0">
                {whatsappSent ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 animate-fade" />
                ) : prepStage >= 3 ? (
                  <PackageCheck className="w-7 h-7 animate-fade" />
                ) : (
                  <Loader2 className="w-7 h-7 animate-spin" />
                )}
              </div>
              <h3 className="text-base font-bold text-[#331420] leading-snug">
                {whatsappSent
                  ? lang === 'ar'
                    ? 'تم إرسال واتساب — اضغطي تأكيد الحجز'
                    : 'WhatsApp Sent — Tap Confirm Booking'
                  : prepStage >= 2
                  ? lang === 'ar'
                    ? 'برجاء إرسال الطلب عبر واتساب للحجز'
                    : 'Please Send on WhatsApp to Reserve'
                  : lang === 'ar'
                  ? 'جارٍ تجهيز طلبك الآن...'
                  : 'Preparing your order...'}
              </h3>
              <p className="text-sm font-extrabold text-[#B54268] mt-1 tabular-nums">
                #{lastOrder.id.replace('ORD-', '')}
              </p>
              <p className="text-[11px] text-neutral-500 mt-0.5 tabular-nums">{lastOrder.date}</p>

              {/* Live 3-Step Preparation & WhatsApp Verification Tracker */}
              <div className="w-full min-w-0 mt-4 p-3.5 rounded-2xl bg-white border border-rose-100 shadow-xs space-y-2.5 text-start">
                {[
                  {
                    isDone: prepStage >= 1,
                    isActive: prepStage === 0,
                    icon: ClipboardCheck,
                    label:
                      lang === 'ar' ? 'جارٍ تسجيل البيانات...' : 'Submitting order details...',
                    doneLabel:
                      lang === 'ar' ? 'تم تسجيل البيانات بنجاح' : 'Details submitted',
                  },
                  {
                    isDone: prepStage >= 2,
                    isActive: prepStage === 1,
                    icon: PackageCheck,
                    label:
                      lang === 'ar'
                        ? 'جارٍ تجهيز الطلب...'
                        : 'Preparing your items...',
                    doneLabel:
                      lang === 'ar'
                        ? lastOrder.fulfillmentType === 'pickup'
                          ? 'جاهز للتجهيز للاستلام من الفرع'
                          : 'جاهز للتجهيز والتوصيل'
                        : lastOrder.fulfillmentType === 'pickup'
                        ? 'Ready for branch pickup prep'
                        : 'Ready for delivery prep',
                  },
                  {
                    isDone: whatsappSent,
                    isActive: prepStage >= 2 && !whatsappSent,
                    icon: CheckCircle2,
                    label:
                      lang === 'ar'
                        ? 'برجاء إرسال واتساب أولاً للحجز'
                        : 'Please send on WhatsApp first to book',
                    doneLabel:
                      lang === 'ar'
                        ? 'تم إرسال واتساب — اضغطي تأكيد الحجز'
                        : 'WhatsApp sent — confirm booking now',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs min-w-0">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                        item.isDone
                          ? 'bg-emerald-100 text-emerald-700'
                          : item.isActive
                          ? 'bg-[#FDF2F6] text-[#B54268]'
                          : 'bg-neutral-100 text-neutral-400'
                      }`}
                    >
                      {item.isDone ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : item.isActive ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <item.icon className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <span
                      className={`font-semibold leading-snug min-w-0 break-words pt-0.5 transition-colors ${
                        item.isDone
                          ? 'text-emerald-700'
                          : item.isActive
                          ? 'text-[#331420]'
                          : 'text-neutral-400'
                      }`}
                    >
                      {item.isDone ? item.doneLabel : item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Full Order Details Card — Strictly Clamped Inside Container Width */}
              <div className="w-full min-w-0 mt-3.5 p-3.5 rounded-2xl bg-[#FDF2F6]/65 border border-rose-100 text-start text-xs space-y-2 overflow-hidden">
                <div className="space-y-1.5 pb-2 border-b border-rose-200/60">
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'الحالة:' : 'Status:'}
                    </span>
                    <span className="font-bold text-[#B54268] text-end min-w-0 break-words">
                      {whatsappSent
                        ? lang === 'ar'
                          ? 'بانتظار تأكيد الحجز'
                          : 'Ready to Book'
                        : lang === 'ar'
                        ? 'بانتظار إرسال واتساب'
                        : 'Awaiting WhatsApp'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'طريقة الاستلام:' : 'Fulfillment:'}
                    </span>
                    <span className="font-bold text-[#331420] text-end min-w-0 break-words">
                      {lastOrder.fulfillmentType === 'pickup'
                        ? lang === 'ar'
                          ? 'استلام من الفرع'
                          : 'Branch Pickup'
                        : lang === 'ar'
                        ? 'توصيل لباب البيت'
                        : 'Home Delivery'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'الاسم:' : 'Name:'}
                    </span>
                    <span className="font-bold text-[#331420] text-end min-w-0 break-words">
                      {lastOrder.customerName}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'الموبايل:' : 'Phone:'}
                    </span>
                    <span
                      className="font-semibold text-[#331420] tabular-nums text-end min-w-0 break-all"
                      dir="ltr"
                    >
                      {lastOrder.phone}
                    </span>
                  </div>
                  {lastOrder.fulfillmentType === 'pickup' ? (
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span className="text-[#8F6877] font-medium shrink-0">
                        {lang === 'ar' ? 'الفرع:' : 'Branch:'}
                      </span>
                      <span className="font-medium text-[#331420] text-end leading-snug min-w-0 break-words">
                        {lang === 'ar'
                          ? 'المنصورة — حي الجامعة (بجوار مسجد الصباحي)'
                          : 'Mansoura — Hay El-Gameaa'}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <span className="text-[#8F6877] font-medium shrink-0">
                          {lang === 'ar' ? 'المدينة:' : 'City:'}
                        </span>
                        <span className="font-medium text-[#331420] text-end min-w-0 break-words">
                          {lastOrder.city}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <span className="text-[#8F6877] font-medium shrink-0">
                          {lang === 'ar' ? 'العنوان:' : 'Address:'}
                        </span>
                        <span className="font-medium text-[#331420] text-end leading-snug min-w-0 break-words">
                          {lastOrder.address}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-1.5 pb-2 border-b border-rose-200/60">
                  <p className="text-[11px] font-bold text-[#8F2D4E]">
                    {lang === 'ar' ? 'المنتجات المطلوبة:' : 'Items:'}
                  </p>
                  {lastOrder.items.map((entry, idx) => (
                    <div
                      key={`prep-${entry.product.id}-${idx}`}
                      className="flex items-start justify-between gap-2 text-[11px] min-w-0"
                    >
                      <span className="text-[#331420] font-medium min-w-0 break-words flex-1">
                        {idx + 1}. {entry.product.name[lang]} × {entry.quantity}
                      </span>
                      <span className="text-[#B54268] font-bold tabular-nums shrink-0 whitespace-nowrap">
                        {fmt(entry.product.price * entry.quantity)} {UI_COPY.currency[lang]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 font-bold text-[#331420] min-w-0">
                  <span>{UI_COPY.total[lang]}</span>
                  <span className="text-[#B54268] tabular-nums whitespace-nowrap shrink-0">
                    {fmt(lastOrder.total)} {UI_COPY.currency[lang]}
                  </span>
                </div>
              </div>

              {/* Required Instruction & Warning Banner */}
              {confirmBlockedMsg && !whatsappSent && (
                <div className="w-full mt-3 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold flex items-center justify-center gap-1.5 animate-fade">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>
                    {lang === 'ar'
                      ? 'لا يمكن تأكيد الحجز قبل إرسال الطلب عبر واتساب أولاً'
                      : 'Please send your order on WhatsApp first before confirming'}
                  </span>
                </div>
              )}

              {/* Action Buttons: 1) Send WhatsApp FIRST -> 2) Confirm Booking Unlocked */}
              <div className="mt-4 flex flex-col gap-2.5 w-full">
                <a
                  href={`${BRAND_CONFIG.whatsappUrl}?text=${encodeURIComponent(
                    buildWhatsappInvoice(lastOrder)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setWhatsappSent(true);
                    setConfirmBlockedMsg(false);
                  }}
                  className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors shadow-sm"
                >
                  {whatsappSent
                    ? lang === 'ar'
                      ? '✓ تم فتح واتساب — إعادة الإرسال إن لزم'
                      : '✓ WhatsApp Opened — Resend if Needed'
                    : lang === 'ar'
                    ? '1. إرسال عبر واتساب أولاً للحجز'
                    : '1. Send on WhatsApp First to Reserve'}
                </a>
                <button
                  type="button"
                  onClick={handleFinalizeBooking}
                  aria-disabled={!whatsappSent}
                  className={`w-full py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                    whatsappSent
                      ? 'bg-[#B54268] hover:bg-[#8F2D4E] text-white shadow-sm cursor-pointer'
                      : 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? '2. تأكيد الطلب (تم الحجز)'
                      : '2. Confirm Order (Booked)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleEditOrderDetails}
                  className="w-full py-2.5 rounded-full border border-rose-200 bg-[#FDF2F6] hover:bg-[#FAE0E8] text-[#8F2D4E] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'تعديل البيانات' : 'Edit Order Details'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Final Confirmation View — Shown ONLY After WhatsApp Sent + Confirm Clicked */}
        {step === 'success' && lastOrder && (
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain cart-scroll p-4 sm:p-5">
            <div className="w-full max-w-full min-w-0 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2.5 shrink-0">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#331420]">
                {lang === 'ar' ? 'تم الحجز بنجاح!' : 'Booking Confirmed!'}
              </h3>
              <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                {lang === 'ar'
                  ? 'تم إرسال طلبك عبر واتساب وتأكيد الحجز'
                  : 'Order sent via WhatsApp and reserved successfully'}
              </p>
              <p className="text-sm font-extrabold text-[#B54268] mt-1.5 tabular-nums">
                #{lastOrder.id.replace('ORD-', '')}
              </p>
              <p className="text-[11px] text-neutral-500 mt-0.5 tabular-nums">{lastOrder.date}</p>

              {/* Detailed Row-by-Row Order Card — Zero Clipping */}
              <div className="w-full min-w-0 mt-4 p-3.5 rounded-2xl bg-[#FDF2F6]/65 border border-rose-100 text-start text-xs space-y-2 overflow-hidden">
                <div className="space-y-1.5 pb-2 border-b border-rose-200/60">
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'الحالة:' : 'Status:'}
                    </span>
                    <span className="font-bold text-emerald-700 text-end min-w-0 break-words">
                      {lang === 'ar' ? 'تم الحجز' : 'Booked'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'طريقة الاستلام:' : 'Fulfillment:'}
                    </span>
                    <span className="font-bold text-[#B54268] text-end min-w-0 break-words">
                      {lastOrder.fulfillmentType === 'pickup'
                        ? lang === 'ar'
                          ? 'حجز واستلام من الفرع'
                          : 'Branch Pickup'
                        : lang === 'ar'
                        ? 'توصيل لباب البيت'
                        : 'Home Delivery'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'الاسم:' : 'Name:'}
                    </span>
                    <span className="font-bold text-[#331420] text-end min-w-0 break-words">
                      {lastOrder.customerName}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <span className="text-[#8F6877] font-medium shrink-0">
                      {lang === 'ar' ? 'الموبايل:' : 'Phone:'}
                    </span>
                    <span
                      className="font-semibold text-[#331420] tabular-nums text-end min-w-0 break-all"
                      dir="ltr"
                    >
                      {lastOrder.phone}
                    </span>
                  </div>
                  {lastOrder.fulfillmentType === 'pickup' ? (
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span className="text-[#8F6877] font-medium shrink-0">
                        {lang === 'ar' ? 'الفرع:' : 'Branch:'}
                      </span>
                      <span className="font-medium text-[#331420] text-end leading-snug min-w-0 break-words">
                        {lang === 'ar'
                          ? 'المنصورة — حي الجامعة (بجوار مسجد الصباحي)'
                          : 'Mansoura — Hay El-Gameaa'}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <span className="text-[#8F6877] font-medium shrink-0">
                          {lang === 'ar' ? 'المدينة:' : 'City:'}
                        </span>
                        <span className="font-medium text-[#331420] text-end min-w-0 break-words">
                          {lastOrder.city}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <span className="text-[#8F6877] font-medium shrink-0">
                          {lang === 'ar' ? 'العنوان:' : 'Address:'}
                        </span>
                        <span className="font-medium text-[#331420] text-end leading-snug min-w-0 break-words">
                          {lastOrder.address}
                        </span>
                      </div>
                    </>
                  )}
                  {lastOrder.promoCode && (
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span className="text-[#8F6877] font-medium shrink-0">
                        {lang === 'ar' ? 'كود الخصم:' : 'Promo Code:'}
                      </span>
                      <span className="font-bold text-emerald-700 text-end min-w-0 break-words">
                        {lastOrder.promoCode} (-{PROMO_RATES[lastOrder.promoCode] ?? appliedPromoPercent}%)
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 pb-2 border-b border-rose-200/60">
                  <p className="text-[11px] font-bold text-[#8F2D4E]">
                    {lang === 'ar' ? 'المنتجات المطلوبة:' : 'Items:'}
                  </p>
                  {lastOrder.items.map((entry, idx) => (
                    <div
                      key={`${entry.product.id}-${idx}`}
                      className="flex items-start justify-between gap-2 text-[11px] min-w-0"
                    >
                      <span className="text-[#331420] font-medium min-w-0 break-words flex-1">
                        {idx + 1}. {entry.product.name[lang]} × {entry.quantity}
                      </span>
                      <span className="text-[#B54268] font-bold tabular-nums shrink-0 whitespace-nowrap">
                        {fmt(entry.product.price * entry.quantity)} {UI_COPY.currency[lang]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 font-bold text-[#331420] min-w-0">
                  <span>{UI_COPY.total[lang]}</span>
                  <span className="text-[#B54268] tabular-nums whitespace-nowrap shrink-0">
                    {fmt(lastOrder.total)} {UI_COPY.currency[lang]}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 w-full">
                <a
                  href={`${BRAND_CONFIG.whatsappUrl}?text=${encodeURIComponent(
                    buildWhatsappInvoice(lastOrder)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors shadow-sm"
                >
                  {lang === 'ar'
                    ? 'إعادة فتح رسالة واتساب'
                    : 'Reopen WhatsApp Message'}
                </a>
                <button
                  type="button"
                  onClick={handleEditOrderDetails}
                  className="w-full py-2.5 rounded-full border border-rose-200 bg-[#FDF2F6] hover:bg-[#FAE0E8] text-[#8F2D4E] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'تعديل البيانات' : 'Edit Order Details'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full px-6 py-2.5 rounded-full bg-[#331420] text-white text-xs font-semibold hover:bg-[#B54268] transition-colors cursor-pointer"
                >
                  {UI_COPY.continueShopping[lang]}
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
