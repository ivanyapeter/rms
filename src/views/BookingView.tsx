import React, { useState } from 'react';
import { PageHeroHeader } from '../components/PageHeroHeader';
import { SEO } from '../components/SEO';
import { StudioInfoCard } from '../components/StudioInfoCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { BookingFormState, GuestBookingItem, Treatment } from '../types';
import { trackGoogleAdsConversion } from '../utils/googleAds';

interface BookingViewProps {
  treatments: Treatment[];
  preselectedTreatmentId?: string;
  preselectedAddOnIds?: string[];
  onNavigate: (view: string, detailId?: string) => void;
}

export const BookingView: React.FC<BookingViewProps> = ({
  treatments,
  preselectedTreatmentId,
  preselectedAddOnIds,
  onNavigate,
}) => {
  const { language, t } = useLanguage();

  const defaultTreatment =
    treatments.find((item) => item.id === preselectedTreatmentId) ||
    treatments.find((item) => item.id === 'traditional-balinese-massage') ||
    treatments[0];

  const defaultTreatmentId = defaultTreatment ? defaultTreatment.id : '';

  // Get tomorrow's date as default
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDateStr = tomorrow.toISOString().split('T')[0];

  const [form, setForm] = useState<BookingFormState>({
    clientName: '',
    whatsappNumber: '',
    email: '',
    preferredDate: defaultDateStr,
    preferredTimeSlot: 'afternoon',
    guestCount: 1,
    guests: [
      {
        guestIndex: 1,
        treatmentId: defaultTreatmentId,
        addOnIds: preselectedAddOnIds || [],
      },
    ],
    specialNotes: '',
  });

  React.useEffect(() => {
    if (preselectedTreatmentId) {
      setForm((prev) => ({
        ...prev,
        guests: prev.guests.map((g, idx) =>
          idx === 0
            ? {
                ...g,
                treatmentId: preselectedTreatmentId,
                addOnIds:
                  preselectedAddOnIds && preselectedAddOnIds.length > 0
                    ? preselectedAddOnIds
                    : g.addOnIds,
              }
            : g
        ),
      }));
    }
  }, [preselectedTreatmentId, preselectedAddOnIds]);

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const timeSlotLabels: Record<string, string> = {
    morning: t('booking.timeSlot.morning'),
    afternoon: t('booking.timeSlot.afternoon'),
    evening: t('booking.timeSlot.evening'),
  };

  const handleGuestCountChange = (count: number) => {
    const validCount = Math.max(1, Math.min(8, count));
    const newGuests: GuestBookingItem[] = [];

    for (let i = 1; i <= validCount; i++) {
      const existing = form.guests.find((g) => g.guestIndex === i);
      if (existing) {
        newGuests.push(existing);
      } else {
        newGuests.push({
          guestIndex: i,
          treatmentId: defaultTreatmentId,
          addOnIds: [],
        });
      }
    }

    setForm((prev) => ({
      ...prev,
      guestCount: validCount,
      guests: newGuests,
    }));
  };

  const updateGuestTreatment = (guestIndex: number, treatmentId: string) => {
    setForm((prev) => ({
      ...prev,
      guests: prev.guests.map((g) =>
        g.guestIndex === guestIndex ? { ...g, treatmentId, addOnIds: [] } : g
      ),
    }));
  };

  const toggleGuestAddOn = (guestIndex: number, addOnId: string) => {
    setForm((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => {
        if (g.guestIndex !== guestIndex) return g;
        const exists = g.addOnIds.includes(addOnId);
        const addOnIds = exists
          ? g.addOnIds.filter((id) => id !== addOnId)
          : [...g.addOnIds, addOnId];
        return { ...g, addOnIds };
      }),
    }));
  };

  // Calculate estimated total price
  const calculateEstimatedTotal = (): number => {
    let total = 0;
    form.guests.forEach((g) => {
      const tItem = treatments.find((t) => t.id === g.treatmentId);
      if (tItem) {
        total += tItem.priceNumber;
        if (g.addOnIds.length > 0 && tItem.additionalServices) {
          g.addOnIds.forEach((addonId) => {
            const addon = tItem.additionalServices?.find((a) => a.id === addonId);
            if (addon) total += addon.priceNumber;
          });
        }
      }
    });
    return total;
  };

  // Compose clean WhatsApp Reservation Message
  const generateWhatsAppMessage = (): string => {
    const isId = language === 'id';
    const timeLabel = timeSlotLabels[form.preferredTimeSlot] || form.preferredTimeSlot;

    const guestLines = form.guests.map((g) => {
      const tItem = treatments.find((t) => t.id === g.treatmentId);
      const tName = tItem ? `${tItem.title} (${tItem.duration} · ${tItem.price})` : 'Traditional Balinese Massage';

      let addonText = '';
      if (g.addOnIds.length > 0 && tItem?.additionalServices) {
        const addonNames = g.addOnIds
          .map((id) => tItem.additionalServices?.find((a) => a.id === id)?.title)
          .filter(Boolean)
          .join(', ');
        if (addonNames) {
          addonText = `\n   + Add-ons: ${addonNames}`;
        }
      }

      return `• Guest ${g.guestIndex}: ${tName}${addonText}`;
    }).join('\n');

    if (isId) {
      return `Halo RE Massage Studio Seminyak, saya ingin reservasi:

👤 Nama: ${form.clientName || '-'}
📱 WhatsApp: ${form.whatsappNumber || '-'}
✉️ Email: ${form.email || '-'}
📅 Tanggal: ${form.preferredDate}
⏰ Waktu: ${timeLabel}
👥 Jumlah Tamu: ${form.guestCount} orang

Perawatan Tamu:
${guestLines}
${form.specialNotes ? `\nCatatan Khusus: ${form.specialNotes}` : ''}

Mohon konfirmasi ketersediaan jadwal terapis. Terima kasih!`;
    }

    return `Hello RE Massage Studio Seminyak, I would like to make a reservation:

👤 Name: ${form.clientName || '-'}
📱 WhatsApp: ${form.whatsappNumber || '-'}
✉️ Email: ${form.email || '-'}
📅 Preferred Date: ${form.preferredDate}
⏰ Time Slot: ${timeLabel}
👥 Number of Guests: ${form.guestCount} guest(s)

Guest Treatments:
${guestLines}
${form.specialNotes ? `\nSpecial Requests / Notes: ${form.specialNotes}` : ''}

Please confirm availability and therapist schedule. Thank you!`;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.clientName.trim()) {
      setErrorMsg(language === 'id' ? 'Mohon lengkapi nama Anda.' : 'Please enter your full name.');
      return;
    }
    if (!form.whatsappNumber.trim()) {
      setErrorMsg(
        language === 'id'
          ? 'Mohon masukkan nomor WhatsApp dengan kode negara.'
          : 'Please enter your WhatsApp phone number.'
      );
      return;
    }
    if (!form.preferredDate) {
      setErrorMsg(language === 'id' ? 'Pilih tanggal reservasi.' : 'Please select a preferred date.');
      return;
    }

    const estimatedTotal = calculateEstimatedTotal();

    // Trigger Google Ads Conversion Hook
    trackGoogleAdsConversion('AW-RE_MASSAGE_STUDIO/BOOKING_CLICK', estimatedTotal, 'IDR');

    // Build WhatsApp URL
    const message = generateWhatsAppMessage();
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `${SITE_CONFIG.contact.whatsappUrl}?text=${encoded}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const whatsappMessagePreview = generateWhatsAppMessage();
  const estimatedTotal = calculateEstimatedTotal();

  return (
    <div className="min-h-screen pb-24">
      <SEO
        title="Reserve Spa Appointment & Multi-Guest Booking"
        description="Book your appointment at RE Massage Studio Seminyak. Choose individual treatments for each guest and submit directly to our WhatsApp reception desk."
      />

      {/* Page Hero Header Banner with 6s ambient breathing */}
      <PageHeroHeader
        title={t('booking.title')}
        subtitle={t('booking.subtitle')}
        kicker={language === 'id' ? 'RESERVASI LANGSUNG · SEMINYAK' : 'INSTANT WHATSAPP RESERVATION · SEMINYAK'}
        image="https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/inner-hero_mqo59j.jpg"
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {submitted ? (
          /* Confirmation Success Card */
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#DDD6C8] shadow-xl text-center max-w-2xl mx-auto space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-[#5E8577]/15 text-[#5E8577] rounded-full flex items-center justify-center text-3xl mx-auto">
              ✓
            </div>

            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-[#1F332C]">
                {language === 'id' ? 'Reservasi Diteruskan ke WhatsApp' : 'Reservation Forwarded to WhatsApp'}
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                {language === 'id'
                  ? 'Kami telah membuka WhatsApp untuk mengirimkan rincian pesanan Anda ke resepsionis kami (+62 822 6669 8020). Tim kami akan segera merespons untuk konfirmasi.'
                  : 'We have initiated your message to our Seminyak reception team (+62 822 6669 8020). Our team will confirm therapist availability promptly.'}
              </p>
            </div>

            {/* Message Box */}
            <div className="bg-[#F8F6F0] p-4 rounded-xl text-left border border-stone-200">
              <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 block mb-2">
                Sent Details
              </span>
              <pre className="text-xs text-stone-700 whitespace-pre-wrap font-sans leading-relaxed">
                {whatsappMessagePreview}
              </pre>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/6282266698020?text=${encodeURIComponent(whatsappMessagePreview)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#5E8577] hover:bg-[#4A6E62] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md"
              >
                Re-open WhatsApp
              </a>
              <button
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-[#1F332C] text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                Edit Information
              </button>
              <button
                onClick={() => onNavigate('landing')}
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-stone-300 text-stone-600 hover:text-stone-900 text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : (
          /* Main Booking Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Form Column */}
            <form
              onSubmit={handleBookingSubmit}
              className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#DDD6C8] shadow-md space-y-8"
            >
              {errorMsg && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <span>⚠️</span>
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* 1. Client Information */}
              <div className="space-y-4">
                <div className="border-b border-[#EAE5DB] pb-2 flex items-center justify-between">
                  <h3 className="font-serif text-xl text-[#1F332C]">
                    1. {t('booking.clientInfo')}
                  </h3>
                  <span className="text-[10px] tracking-wider uppercase text-[#5E8577] font-bold">
                    Primary Contact
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                      {t('booking.name')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.clientName}
                      onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                      placeholder={t('booking.namePlaceholder')}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm text-[#1F332C] focus:outline-none focus:ring-2 focus:ring-[#5E8577]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                        {t('booking.whatsapp')} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.whatsappNumber}
                        onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                        placeholder={t('booking.whatsappPlaceholder')}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm text-[#1F332C] focus:outline-none focus:ring-2 focus:ring-[#5E8577]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                        {t('booking.email')}
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={t('booking.emailPlaceholder')}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm text-[#1F332C] focus:outline-none focus:ring-2 focus:ring-[#5E8577]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Date & Time Preferences */}
              <div className="space-y-4">
                <div className="border-b border-[#EAE5DB] pb-2 flex items-center justify-between">
                  <h3 className="font-serif text-xl text-[#1F332C]">
                    2. {t('booking.preferences')}
                  </h3>
                  <span className="text-[10px] tracking-wider uppercase text-stone-400">
                    Open 10am - 11pm Daily
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                      {t('booking.date')} *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm text-[#1F332C] focus:outline-none focus:ring-2 focus:ring-[#5E8577]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                      {t('booking.timeSlot')} *
                    </label>
                    <select
                      value={form.preferredTimeSlot}
                      onChange={(e) => setForm({ ...form, preferredTimeSlot: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm text-[#1F332C] focus:outline-none focus:ring-2 focus:ring-[#5E8577] bg-white"
                    >
                      <option value="morning">{t('booking.timeSlot.morning')}</option>
                      <option value="afternoon">{t('booking.timeSlot.afternoon')}</option>
                      <option value="evening">{t('booking.timeSlot.evening')}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 3. Number of Guests & Treatment Selection */}
              <div className="space-y-5">
                <div className="border-b border-[#EAE5DB] pb-2 flex items-center justify-between">
                  <h3 className="font-serif text-xl text-[#1F332C]">
                    3. {t('booking.guestCount')} &amp; Treatments
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-stone-500 font-medium">Guests:</span>
                    <div className="flex items-center bg-stone-100 rounded-lg p-0.5 border border-stone-300">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleGuestCountChange(num)}
                          className={`w-7 h-7 rounded text-xs font-bold transition-all ${
                            form.guestCount === num
                              ? 'bg-[#3C5A4F] text-white shadow-xs'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Per-Guest Treatment Pickers */}
                <div className="space-y-4">
                  {form.guests.map((guest) => {
                    const selectedTreatment = treatments.find((t) => t.id === guest.treatmentId);
                    return (
                      <div
                        key={guest.guestIndex}
                        className="p-5 rounded-2xl bg-[#F8F6F0] border border-[#DDD6C8] space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-bold text-[#1F332C] text-sm">
                            {t('booking.guest')} #{guest.guestIndex}
                          </span>
                          {selectedTreatment && (
                            <span className="text-xs font-semibold text-[#5E8577]">
                              {selectedTreatment.price} · {selectedTreatment.duration}
                            </span>
                          )}
                        </div>

                        {/* Treatment dropdown */}
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-500 mb-1">
                            {t('booking.selectTreatment')}
                          </label>
                          <select
                            value={guest.treatmentId}
                            onChange={(e) =>
                              updateGuestTreatment(guest.guestIndex, e.target.value)
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm text-[#1F332C] bg-white focus:outline-none focus:ring-2 focus:ring-[#5E8577]"
                          >
                            {treatments.map((tItem) => (
                              <option key={tItem.id} value={tItem.id}>
                                {tItem.title} — {tItem.duration} ({tItem.price})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Optional Add-ons for this treatment */}
                        {selectedTreatment?.additionalServices &&
                          selectedTreatment.additionalServices.length > 0 && (
                            <div className="pt-2">
                              <span className="block text-[10px] uppercase tracking-wider font-bold text-stone-400 mb-1.5">
                                Optional Add-ons (30 mins):
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {selectedTreatment.additionalServices.map((addon) => {
                                  const isChecked = guest.addOnIds.includes(addon.id);
                                  return (
                                    <label
                                      key={addon.id}
                                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                                        isChecked
                                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                          : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                                      }`}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => toggleGuestAddOn(guest.guestIndex, addon.id)}
                                        className="rounded text-[#5E8577] focus:ring-[#5E8577]"
                                      />
                                      <div className="flex-1 flex justify-between">
                                        <span className="font-medium">{addon.title}</span>
                                        <span className="text-stone-400 ml-1">{addon.price}</span>
                                      </div>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. Special Requests */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                  {t('booking.specialNotes')}
                </label>
                <textarea
                  rows={3}
                  value={form.specialNotes}
                  onChange={(e) => setForm({ ...form, specialNotes: e.target.value })}
                  placeholder={t('booking.specialNotesPlaceholder')}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm text-[#1F332C] focus:outline-none focus:ring-2 focus:ring-[#5E8577]"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#5E8577] hover:bg-[#4A6E62] text-white text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all shadow-lg hover:shadow-xl hover:scale-[1.01] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>💬</span>
                  <span>{t('booking.sendWhatsApp')}</span>
                </button>
                <p className="text-[11px] text-stone-500 text-center mt-3 leading-relaxed">
                  {t('booking.receptionNotice')}
                </p>
              </div>
            </form>

            {/* Sidebar Column: Live Preview & Summary */}
            <div className="lg:col-span-5 space-y-6">
              {/* Summary Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DDD6C8] shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <span className="font-serif text-lg text-[#1F332C]">Reservation Summary</span>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-semibold">
                    {form.guestCount} {form.guestCount === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>

                <div className="space-y-3 text-xs text-stone-700">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Date:</span>
                    <span className="font-semibold text-[#1F332C]">{form.preferredDate || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Time Slot:</span>
                    <span className="font-semibold text-[#1F332C]">
                      {timeSlotLabels[form.preferredTimeSlot]}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Client:</span>
                    <span className="font-semibold text-[#1F332C]">{form.clientName || 'Not specified'}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 block">
                    Treatments Selected
                  </span>
                  {form.guests.map((g) => {
                    const tItem = treatments.find((t) => t.id === g.treatmentId);
                    return (
                      <div key={g.guestIndex} className="text-xs flex justify-between py-1 border-b border-stone-50">
                        <span className="text-stone-600">
                          G{g.guestIndex}: {tItem?.title || 'Massage'}
                        </span>
                        <span className="font-semibold text-[#1F332C]">{tItem?.price}</span>
                      </div>
                    );
                  })}
                </div>

                {estimatedTotal > 0 && (
                  <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase font-bold text-stone-500 block">Estimated Rate:</span>
                      <span className="text-[10px] text-stone-400">Pay at studio (Card, Cash, QRIS)</span>
                    </div>
                    <span className="font-serif text-xl font-bold text-[#3C5A4F]">
                      IDR {(estimatedTotal / 1000).toLocaleString()}K
                    </span>
                  </div>
                )}
              </div>

              {/* Live WhatsApp Message Preview Card */}
              <div className="bg-[#E7F0EB] rounded-3xl p-6 sm:p-7 border border-[#C6DDD1] space-y-3 shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="text-lg">💬</span>
                  <h4 className="font-serif text-base font-bold text-[#1F332C]">
                    {t('booking.previewTitle')}
                  </h4>
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed">
                  This formatted message will open in your WhatsApp app ready to send with one tap:
                </p>

                <div className="bg-white/90 p-4 rounded-2xl border border-[#B3D1C1] text-xs text-stone-800 font-mono whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
                  {whatsappMessagePreview}
                </div>
              </div>

              {/* Studio Info Card */}
              <StudioInfoCard variant="compact" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
