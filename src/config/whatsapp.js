export const WHATSAPP_NUMBER = "917994503003";
export const WHATSAPP_DISPLAY = "+91 7994503003";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Wed Stories Events! I visited your website and would love to know more about your wedding and event planning services. Could you please share more details?";

export const WHATSAPP_MENU_WELCOME =
  "Namaste 🙏 Planning a wedding or celebration? Tap one of the options below and let's make your special day unforgettable!";

// shortcut: static website menu using wa.me deep links; upgrade to Meta WhatsApp Business Cloud API Interactive List Messages when a verified backend webhook is set up.
export const WHATSAPP_MENU_OPTIONS = [
  {
    id: "wedding-planning",
    label: "Wedding Planning",
    message:
      "Hello Wed Stories Events! I am interested in Wedding Planning services for an upcoming wedding. Could you please share your packages, availability, and next steps?",
  },
  {
    id: "wedding-decorations",
    label: "Wedding Decorations",
    message:
      "Hello Wed Stories Events! I would love to enquire about Wedding Decorations and bespoke stage styling. Could you please share your design options and details?",
  },
  {
    id: "engagement-decorations",
    label: "Engagement Decorations",
    message:
      "Hello Wed Stories Events! I am looking for Engagement Decorations for our upcoming ceremony. Could you please share styling ideas and availability?",
  },
  {
    id: "reception-events",
    label: "Reception Events",
    message:
      "Hello Wed Stories Events! I would like to enquire about planning and styling a Reception Event. Could you please share more details?",
  },
  {
    id: "destination-weddings",
    label: "Destination Weddings",
    message:
      "Hello Wed Stories Events! I am planning a Destination Wedding and would love to know how your team can design and coordinate our celebration.",
  },
  {
    id: "birthday-special-celebrations",
    label: "Birthday & Special Celebrations",
    message:
      "Hello Wed Stories Events! I am planning a Birthday or Special Celebration and would love to explore your decor and event planning options.",
  },
  {
    id: "something-else",
    label: "Something Else",
    message:
      "Hello Wed Stories Events! I visited your website and have a custom celebration enquiry. Could we connect to discuss the details?",
  },
];

export function getWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  const text = (message || DEFAULT_WHATSAPP_MESSAGE).trim();
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function getMenuOptionWhatsAppUrl(option) {
  return getWhatsAppUrl(option?.message || DEFAULT_WHATSAPP_MESSAGE);
}

export function buildEnquiryMessage({
  name,
  phone,
  eventType,
  eventDate,
  message,
}) {
  return [
    "Hello Wed Stories Events! I would like to enquire about an upcoming celebration:",
    "",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Event Type: ${eventType.trim()}`,
    `Event Date: ${eventDate.trim()}`,
    `Message: ${message.trim()}`,
  ].join("\n");
}

export function validateEnquiryForm({
  name,
  phone,
  eventType,
  eventDate,
  message,
}) {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  const digits = (phone || "").replace(/\D/g, "");
  if (digits.length < 10) {
    errors.phone = "Please enter a valid phone number (at least 10 digits).";
  }

  if (!eventType || !eventType.trim()) {
    errors.eventType = "Please select an event type.";
  }

  if (!eventDate || !eventDate.trim()) {
    errors.eventDate = "Please select your preferred event date.";
  }

  if (!message || message.trim().length < 5) {
    errors.message = "Please share a brief note about your celebration.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
