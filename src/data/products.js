export const PRODUCTS = [
  { id: 'p1', image: '/images/tote.svg', name: 'Canvas tote', price: 24, category: 'Bags', color: '#2f5d50', description: 'Heavy cotton canvas tote with inner pocket.' },
  { id: 'p2', image: '/images/shirt.svg', name: 'Linen shirt', price: 58, category: 'Clothing', color: '#7a5c3e', description: 'Relaxed-fit shirt in washed linen.' },
  { id: 'p3', image: '/images/mug.svg', name: 'Ceramic mug', price: 16, category: 'Home', color: '#3e5c7a', description: 'Stoneware mug, 350 ml, dishwasher safe.' },
  { id: 'p4', image: '/images/scarf.svg', name: 'Wool scarf', price: 39, category: 'Clothing', color: '#7a3e5c', description: 'Soft merino scarf, 180 cm long.' },
  { id: 'p5', image: '/images/lamp.svg', name: 'Desk lamp', price: 72, category: 'Home', color: '#5c7a3e', description: 'Adjustable LED lamp with warm light.' },
  { id: 'p6', image: '/images/wallet.svg', name: 'Leather wallet', price: 45, category: 'Bags', color: '#3e3e7a', description: 'Slim bifold wallet, six card slots.' },
  { id: 'p7', image: '/images/notebook.svg', name: 'Notebook set', price: 12, category: 'Stationery', color: '#7a6d3e', description: 'Three dotted A5 notebooks.' },
  { id: 'p8', image: '/images/pen.svg', name: 'Fountain pen', price: 34, category: 'Stationery', color: '#3e7a6d', description: 'Medium nib pen with converter.' }
];

export const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

export const findProduct = id => PRODUCTS.find(p => p.id === id);

export const money = n => '$' + n.toFixed(2);

// Demo accounts only. No real authentication.
export const DEMO_USERS = {
  'admin@sandbox.test': { password: 'admin123', role: 'admin' },
  'viewer@sandbox.test': { password: 'viewer123', role: 'viewer' }
};
