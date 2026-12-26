// Everything a shop can change lives in this file: name, phone, UPI ID and the menu.
// Demo data: the names, prices and details below are samples, not the shops' real ones.
// Online database. Leave both empty for demo mode (everything stays in the browser).
// Only the project URL and the anon public key go here. Never the service_role key or the database password.
window.SUPABASE = { url: '', anonKey: '' };

window.SHOPS = {
  madhur: {
    name: { hi: 'मधुर स्वीट्स', en: 'Madhur Sweets' },
    tagline: { hi: 'शुद्ध देसी घी की मिठाइयाँ', en: 'Sweets made in pure desi ghee' },
    area: { hi: 'अयोध्या, उत्तर प्रदेश', en: 'Ayodhya, Uttar Pradesh' },
    hours: { hi: 'रोज़ सुबह 8 से रात 10 बजे', en: 'Every day, 8 am to 10 pm' },
    whatsapp: '', // shop's number with country code, e.g. 919876543210. Empty: the customer picks the chat.
    upi: '', // e.g. madhursweets@upi
    theme: { main: '#B5124E', deep: '#6B0A2C' },
  },
  sheetla: {
    name: { hi: 'शीतला स्वीट्स', en: 'Sheetla Sweets' },
    tagline: { hi: 'हर त्योहार की मिठास', en: 'The sweetness of every festival' },
    area: { hi: 'अयोध्या, उत्तर प्रदेश', en: 'Ayodhya, Uttar Pradesh' },
    hours: { hi: 'रोज़ सुबह 7 से रात 10 बजे', en: 'Every day, 7 am to 10 pm' },
    whatsapp: '', // shop's number with country code, e.g. 919876543210. Empty: the customer picks the chat.
    upi: '',
    theme: { main: '#0E6B62', deep: '#07403B' },
  },
};

window.CATEGORIES = [
  { id: 'all', hi: 'सब', en: 'All' },
  { id: 'milk', hi: 'खोया और दूध', en: 'Khoya and milk' },
  { id: 'ghee', hi: 'देसी घी', en: 'Desi ghee' },
  { id: 'dry', hi: 'मेवा', en: 'Dry fruit' },
  { id: 'bengali', hi: 'बंगाली', en: 'Bengali' },
  { id: 'namkeen', hi: 'नमकीन', en: 'Snacks' },
  { id: 'box', hi: 'डिब्बे', en: 'Gift boxes' },
];

// unit 'kg': price is for 1 kg and it sells in 250 g steps. unit 'piece' or 'box': price is for one.
window.MENU = [
  { id: 'peda', cat: 'milk', hi: 'खोया पेड़ा', en: 'Khoya peda', price: 480, unit: 'kg', tag: { hi: 'प्रसाद के लिए', en: 'For prasad' } },
  { id: 'kalakand', cat: 'milk', hi: 'कलाकंद', en: 'Kalakand', price: 520, unit: 'kg' },
  { id: 'barfi', cat: 'milk', hi: 'दूध बर्फ़ी', en: 'Milk barfi', price: 460, unit: 'kg' },
  { id: 'rabdi', cat: 'milk', hi: 'रबड़ी', en: 'Rabdi', price: 400, unit: 'kg' },
  { id: 'besan', cat: 'ghee', hi: 'बेसन के लड्डू', en: 'Besan laddu', price: 440, unit: 'kg', tag: { hi: 'सबसे ज़्यादा बिकने वाला', en: 'Best seller' } },
  { id: 'motichoor', cat: 'ghee', hi: 'मोतीचूर के लड्डू', en: 'Motichoor laddu', price: 420, unit: 'kg' },
  { id: 'jalebi', cat: 'ghee', hi: 'देसी घी जलेबी', en: 'Desi ghee jalebi', price: 360, unit: 'kg' },
  { id: 'gulab', cat: 'ghee', hi: 'गुलाब जामुन', en: 'Gulab jamun', price: 380, unit: 'kg' },
  { id: 'soan', cat: 'ghee', hi: 'सोन पापड़ी', en: 'Soan papdi', price: 340, unit: 'kg' },
  { id: 'kaju', cat: 'dry', hi: 'काजू कतली', en: 'Kaju katli', price: 980, unit: 'kg', tag: { hi: 'शादी की पसंद', en: 'Wedding favourite' } },
  { id: 'anjeer', cat: 'dry', hi: 'अंजीर बर्फ़ी', en: 'Anjeer barfi', price: 1100, unit: 'kg' },
  { id: 'rasgulla', cat: 'bengali', hi: 'रसगुल्ला', en: 'Rasgulla', price: 340, unit: 'kg' },
  { id: 'rasmalai', cat: 'bengali', hi: 'रसमलाई', en: 'Rasmalai', price: 30, unit: 'piece' },
  { id: 'chamcham', cat: 'bengali', hi: 'चमचम', en: 'Chamcham', price: 420, unit: 'kg' },
  { id: 'samosa', cat: 'namkeen', hi: 'समोसा', en: 'Samosa', price: 12, unit: 'piece' },
  { id: 'kachori', cat: 'namkeen', hi: 'राज कचौड़ी', en: 'Raj kachori', price: 60, unit: 'piece' },
  { id: 'mixture', cat: 'namkeen', hi: 'नमकीन मिक्सचर', en: 'Namkeen mixture', price: 280, unit: 'kg' },
  { id: 'box500', cat: 'box', hi: 'मिक्स मिठाई डिब्बा (500 ग्राम)', en: 'Mixed sweets box (500 g)', price: 320, unit: 'box' },
  { id: 'box1', cat: 'box', hi: 'शादी का डिब्बा (1 किलो)', en: 'Wedding box (1 kg)', price: 650, unit: 'box', tag: { hi: '50 से ज़्यादा पर छूट', en: 'Discount above 50' } },
  { id: 'prasad', cat: 'box', hi: 'प्रसाद डिब्बा (पेड़ा, 250 ग्राम)', en: 'Prasad box (peda, 250 g)', price: 140, unit: 'box' },
];
