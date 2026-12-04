// Configurable business details. Leave a field empty to hide it on the site.
export const site = {
  name: 'Epik Solutions',
  url: import.meta.env.VITE_SITE_URL ?? '',
  email: '',
  whatsapp: '', // digits only, with country code
  phone: '',
  address: '',
  hours: '',
}

export const NAV_PATHS = ['', 'services', 'projects', 'about', 'contact']
export const PRICES = { start: 5500, business: 12000, growth: 25000 }
export const TOOLS = ['WhatsApp', 'Google Maps', 'Google Workspace', 'Microsoft 365', 'WordPress', 'Shopify', 'Windows', 'Linux']

export const formatNad = (amount) => `N$${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
