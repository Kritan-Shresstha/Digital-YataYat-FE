// Change these to your real details before you launch.
export const SITE = {
  name: 'Digital Yatayat',
  nameNp: 'डिजिटल यातायात',
  email: 'support@digitalyatayat.com',
  phone: '+977 1 5000000',
  address: 'Kathmandu, Nepal',
  hours: 'Every day, 6 am to 9 pm',
}

export const CITIES = [
  'Kathmandu',
  'Pokhara',
  'Chitwan',
  'Lumbini',
  'Butwal',
  'Bhairahawa',
  'Nepalgunj',
  'Dhangadhi',
  'Mahendranagar',
  'Janakpur',
  'Birgunj',
  'Hetauda',
  'Biratnagar',
  'Itahari',
  'Dharan',
]

// must match backend src/constants/transport.js
export const VEHICLE_TYPES = ['Luxury Coach', 'Sleeper Coach', 'Tourist Coach', 'Electric Coach'] as const

export const AMENITIES = [
  'Air conditioning',
  'Wi-Fi',
  'Reclining seats',
  'Charging port',
  'Refreshments',
  'Washroom',
  'Blanket and pillow',
  'Live location',
]

export const MAX_SEATS_PER_BOOKING = 6

export const POPULAR_ROUTES = [
  { from: 'Kathmandu', to: 'Pokhara' },
  { from: 'Pokhara', to: 'Kathmandu' },
  { from: 'Kathmandu', to: 'Chitwan' },
  { from: 'Kathmandu', to: 'Lumbini' },
  { from: 'Pokhara', to: 'Lumbini' },
  { from: 'Chitwan', to: 'Kathmandu' },
]
