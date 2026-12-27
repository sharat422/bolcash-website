import { LAUNCH } from "./site";

/** `value` is what the API accepts. `label` is what people see. */
export const BUSINESS_TYPES = [
  { value: "distributor", label: "Distributor" },
  { value: "agency", label: "Agency" },
  { value: "fmcg", label: "FMCG" },
  { value: "wholesale", label: "Wholesale" },
  { value: "retail", label: "Retail" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "services", label: "Services" },
  { value: "restaurant_food", label: "Restaurant / Food" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "other", label: "Other" },
] as const;

/** Labels for the same values, in order, for a translated form. */
const typesIn = (labels: string[]) =>
  BUSINESS_TYPES.map((t, i) => ({ value: t.value, label: labels[i] ?? t.label }));

/** The form fields. The JSON sent to POST {API_URL}/waitlist is these plus `source` (the page slug). */
export type WaitlistValues = {
  name: string;
  business_type: string;
  city: string;
  phone: string;
  consent: boolean;
};

/** Every user-facing string in the waitlist form, in one language. */
export type WaitlistText = {
  name: string;
  businessType: string;
  select: string;
  businessTypes: { readonly value: string; readonly label: string }[];
  city: string;
  phone: string;
  phoneHint: string;
  consent: string;
  submit: string;
  submitting: string;
  success: string;
  genericError: string;
  serverError: string;
  errors: {
    name: string;
    businessType: string;
    city: string;
    phone: string;
    consent: string;
  };
};

export const WAITLIST_TEXT_EN: WaitlistText = {
  name: "Name",
  businessType: "Business type",
  select: "Select",
  businessTypes: [...BUSINESS_TYPES],
  city: "City",
  phone: "Phone number",
  phoneHint: "10-digit Indian mobile number.",
  consent: "I agree to be contacted about the Bolcash launch.",
  submit: "Join the waitlist",
  submitting: "Joining…",
  success: `You are on the waitlist. We will message you when Bolcash launches in ${LAUNCH}.`,
  genericError: "Something went wrong. Please try again.",
  serverError: "Could not reach the server. Check your internet and try again.",
  errors: {
    name: "Enter your name.",
    businessType: "Choose your business type.",
    city: "Enter your city.",
    phone: "Enter a 10-digit Indian mobile number.",
    consent: "Please tick the box to agree to be contacted.",
  },
};

// Kannada form text. Have a native Kannada speaker review before the Bangalore event.
export const WAITLIST_TEXT_KN: WaitlistText = {
  name: "ಹೆಸರು",
  businessType: "ವ್ಯವಹಾರದ ವಿಧ",
  select: "ಆಯ್ಕೆಮಾಡಿ",
  businessTypes: typesIn([
    "ವಿತರಕರು",
    "ಏಜೆನ್ಸಿ",
    "FMCG",
    "ಸಗಟು ವ್ಯಾಪಾರ",
    "ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರ",
    "ಉತ್ಪಾದನೆ",
    "ಸೇವೆಗಳು",
    "ರೆಸ್ಟೋರೆಂಟ್ / ಆಹಾರ",
    "ಇ-ಕಾಮರ್ಸ್",
    "ಇತರೆ",
  ]),
  city: "ನಗರ",
  phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
  phoneHint: "10-ಅಂಕಿಯ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ.",
  consent: "ಬೋಲ್‌ಕ್ಯಾಶ್ ಬಿಡುಗಡೆಯ ಬಗ್ಗೆ ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.",
  submit: "ವೇಟ್‌ಲಿಸ್ಟ್‌ಗೆ ಸೇರಿ",
  submitting: "ಸೇರುತ್ತಿದೆ…",
  success: `ನೀವು ವೇಟ್‌ಲಿಸ್ಟ್‌ನಲ್ಲಿದ್ದೀರಿ. ಬೋಲ್‌ಕ್ಯಾಶ್ ${LAUNCH}ರಲ್ಲಿ ಬಿಡುಗಡೆಯಾದಾಗ ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತೇವೆ.`,
  genericError: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  serverError: "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  errors: {
    name: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    businessType: "ನಿಮ್ಮ ವ್ಯವಹಾರದ ವಿಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    city: "ನಿಮ್ಮ ನಗರವನ್ನು ನಮೂದಿಸಿ.",
    phone: "10-ಅಂಕಿಯ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
    consent: "ಸಂಪರ್ಕಿಸಲು ಒಪ್ಪಲು ಪೆಟ್ಟಿಗೆಯನ್ನು ಟಿಕ್ ಮಾಡಿ.",
  },
};

// Telugu form text. Have a native Telugu speaker review before launch.
export const WAITLIST_TEXT_TE: WaitlistText = {
  name: "పేరు",
  businessType: "వ్యాపార రకం",
  select: "ఎంచుకోండి",
  businessTypes: typesIn([
    "పంపిణీదారు",
    "ఏజెన్సీ",
    "FMCG",
    "హోల్\u200cసేల్",
    "రిటైల్",
    "తయారీ",
    "సేవలు",
    "రెస్టారెంట్ / ఆహారం",
    "ఈ-కామర్స్",
    "ఇతర",
  ]),
  city: "నగరం",
  phone: "ఫోన్ నంబర్",
  phoneHint: "10 అంకెల భారతీయ మొబైల్ నంబర్.",
  consent: "బోల్‌క్యాష్ విడుదల గురించి నన్ను సంప్రదించడానికి నేను అంగీకరిస్తున్నాను.",
  submit: "వెయిట్‌లిస్ట్‌లో చేరండి",
  submitting: "చేరుతున్నారు…",
  success: `మీరు వెయిట్‌లిస్ట్‌లో ఉన్నారు. బోల్‌క్యాష్ ${LAUNCH}లో విడుదలైనప్పుడు మీకు సందేశం పంపుతాము.`,
  genericError: "ఏదో తప్పు జరిగింది. దయచేసి మళ్లీ ప్రయత్నించండి.",
  serverError: "సర్వర్‌ను చేరుకోలేకపోయాము. మీ ఇంటర్నెట్ చూసి మళ్లీ ప్రయత్నించండి.",
  errors: {
    name: "మీ పేరు నమోదు చేయండి.",
    businessType: "మీ వ్యాపార రకాన్ని ఎంచుకోండి.",
    city: "మీ నగరాన్ని నమోదు చేయండి.",
    phone: "10 అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి.",
    consent: "సంప్రదించడానికి అంగీకరిస్తూ బాక్స్‌ను టిక్ చేయండి.",
  },
};

// Tamil form text. Have a native Tamil speaker review before launch.
export const WAITLIST_TEXT_TA: WaitlistText = {
  name: "பெயர்",
  businessType: "வணிக வகை",
  select: "தேர்ந்தெடுக்கவும்",
  businessTypes: typesIn([
    "விநியோகஸ்தர்",
    "முகவர் நிறுவனம்",
    "FMCG",
    "மொத்த வணிகம்",
    "சில்லறை வணிகம்",
    "உற்பத்தி",
    "சேவைகள்",
    "உணவகம் / உணவு",
    "இ-காமர்ஸ்",
    "மற்றவை",
  ]),
  city: "நகரம்",
  phone: "தொலைபேசி எண்",
  phoneHint: "10 இலக்க இந்திய மொபைல் எண்.",
  consent: "போல்கேஷ் வெளியீடு பற்றி என்னைத் தொடர்பு கொள்ள ஒப்புக்கொள்கிறேன்.",
  submit: "காத்திருப்புப் பட்டியலில் சேருங்கள்",
  submitting: "சேர்கிறது…",
  success: `நீங்கள் காத்திருப்புப் பட்டியலில் உள்ளீர்கள். போல்கேஷ் ${LAUNCH} மாதம் வெளியானதும் உங்களுக்குச் செய்தி அனுப்புவோம்.`,
  genericError: "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
  serverError: "சர்வரை அடைய முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
  errors: {
    name: "உங்கள் பெயரை உள்ளிடவும்.",
    businessType: "உங்கள் வணிக வகையைத் தேர்ந்தெடுக்கவும்.",
    city: "உங்கள் நகரத்தை உள்ளிடவும்.",
    phone: "10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.",
    consent: "தொடர்பு கொள்ள ஒப்புக்கொண்டு பெட்டியில் டிக் செய்யவும்.",
  },
};

export const cleanPhone = (s: string) => s.replace(/[\s-]/g, "");

/** Returns an error message, or null if the values are fine. */
export function validateWaitlist(
  v: WaitlistValues,
  text: WaitlistText = WAITLIST_TEXT_EN,
): string | null {
  if (!v.name.trim()) return text.errors.name;
  if (!text.businessTypes.some((t) => t.value === v.business_type)) return text.errors.businessType;
  if (!v.city.trim()) return text.errors.city;
  if (!/^[6-9]\d{9}$/.test(cleanPhone(v.phone))) return text.errors.phone;
  if (!v.consent) return text.errors.consent;
  return null;
}

export const DEMO_TEXT: WaitlistText = {
  ...WAITLIST_TEXT_EN,
  consent: "I agree to be contacted about a Bolcash demo.",
  submit: "Request a demo",
  submitting: "Sending…",
  success: "Demo requested. We’ll message you to arrange a time.",
};
