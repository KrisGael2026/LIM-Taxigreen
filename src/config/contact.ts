export const CONTACT_CONFIG = {
  phonePrimary: "+51 921 532 170",
  phoneSecondary: "+51 912 345 678",
  // Centralized WhatsApp number (configurable via env variable or fallback)
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "51921532170",
  whatsappDisplay: "+51 921 532 170",
  email: "contacto@taxigreenlima.pe",
  address: "Av. Elmer Faucett 2850, Callao - Lima, Perú",
  operatingHours: "Atención 24 horas, los 365 días del año",
  paymentMethods: [
    { name: "Yape", icon: "Smartphone" },
    { name: "Plin", icon: "Smartphone" },
    { name: "Tarjeta Visa / Mastercard", icon: "CreditCard" },
    { name: "Efectivo Soles / USD", icon: "Banknote" },
    { name: "Transferencia Bancaria", icon: "Building2" },
  ],
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "51921532170"}`,
  },
};
