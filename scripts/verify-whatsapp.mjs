import assert from 'node:assert/strict';
import {
  WHATSAPP_NUMBER,
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_MENU_WELCOME,
  WHATSAPP_MENU_OPTIONS,
  getWhatsAppUrl,
  getMenuOptionWhatsAppUrl,
  buildEnquiryMessage,
  validateEnquiryForm,
} from '../src/config/whatsapp.js';

assert.equal(WHATSAPP_NUMBER, '917994503003', 'Exact WhatsApp number required');

const defaultUrl = new URL(getWhatsAppUrl());
assert.equal(defaultUrl.origin + defaultUrl.pathname, 'https://wa.me/917994503003');
assert.equal(
  defaultUrl.searchParams.get('text'),
  DEFAULT_WHATSAPP_MESSAGE,
  'Default pre-filled message must match exactly'
);

assert.equal(
  WHATSAPP_MENU_WELCOME,
  "Namaste 🙏 Planning a wedding or celebration? Tap one of the options below and let's make your special day unforgettable!",
  'Welcome message must match exact copy'
);

const expectedLabels = [
  'Wedding Planning',
  'Wedding Decorations',
  'Engagement Decorations',
  'Reception Events',
  'Destination Weddings',
  'Birthday & Special Celebrations',
  'Something Else',
];
assert.deepEqual(
  WHATSAPP_MENU_OPTIONS.map((o) => o.label),
  expectedLabels,
  'All 7 menu options must be present in exact order'
);

for (const option of WHATSAPP_MENU_OPTIONS) {
  const url = new URL(getMenuOptionWhatsAppUrl(option));
  assert.equal(url.origin + url.pathname, 'https://wa.me/917994503003');
  const decoded = url.searchParams.get('text');
  assert.ok(decoded && decoded.length > 20, `Option ${option.label} must have a pre-filled message`);
}

const invalid = validateEnquiryForm({
  name: ' ',
  phone: '12345',
  eventType: '',
  eventDate: '',
  message: 'hi',
});
assert.equal(invalid.valid, false);
assert.equal(Object.keys(invalid.errors).length, 5, 'All 5 fields must validate');

const payload = {
  name: 'Aarav Menon',
  phone: '+91 98765 43210',
  eventType: 'Wedding Planning',
  eventDate: '2027-02-14',
  message: 'Outdoor floral reception in Palakkad for 350 guests.',
};
const valid = validateEnquiryForm(payload);
assert.equal(valid.valid, true);

const personalizedUrl = new URL(getWhatsAppUrl(buildEnquiryMessage(payload)));
assert.equal(personalizedUrl.origin + personalizedUrl.pathname, 'https://wa.me/917994503003');
const decodedText = personalizedUrl.searchParams.get('text');
for (const value of Object.values(payload)) {
  assert.ok(decodedText.includes(value), `Missing field in message: ${value}`);
}

console.log('All WhatsApp config, 7-option menu, URL, validation, and message assertions passed.');
