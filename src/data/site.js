export const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mascular-2a757.web.app').replace(/\/+$/, '');
export const sales = {
  phone: '+917291856050', display: '+91 72918 56050',
  alternate: '+918447623792', alternateDisplay: '+91 84476 23792', email:'sales@admirenutra.com',
};
export const location = {
  label: 'Manufacturing Unit and Corporate Office Address',
  cityLabel: 'Sector 63, Noida',
  address: 'E 160 Block, Hazratpur Wajidpur, E Block, Sector 63, Noida, Uttar Pradesh 201309',
  streetAddress: 'E 160 Block, Hazratpur Wajidpur, E Block, Sector 63',
  city: 'Noida',
  state: 'Uttar Pradesh',
  postalCode: '201309',
  country: 'IN',
  latitude: 28.622158675670054,
  longitude: 77.38401127550041,
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2536626008196!2d77.38401127550041!3d28.622158675670054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef723cbac311%3A0x75a532f3ff3737e8!2sE%20160%20Block%2C%20Hazratpur%20Wajidpur%2C%20E%20Block%2C%20Sector%2063%2C%20Noida%2C%20Uttar%20Pradesh%20201309!5e0!3m2!1sen!2sin!4v1797873037953!5m2!1sen!2sin',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=E%20160%20Block%2C%20Hazratpur%20Wajidpur%2C%20E%20Block%2C%20Sector%2063%2C%20Noida%2C%20Uttar%20Pradesh%20201309',
};
export function isAccount(path='') { return /^\/(admin|portal)(\/|$)/.test(path); }
