export const invitation = {
  couple: 'Avery & Jordan',
  initials: 'A + J',
  names: ['Avery', 'Jordan'],
  announcement: 'A celebration of love',
  date: 'Saturday, September 18, 2027',
  shortDate: '09.18.27',
  timeRange: 'Four o’clock in the afternoon',
  location: 'Hudson Valley, New York',
  message:
    'After all the little moments that brought us here, we would love to gather the people we love most for one very special day.',
  heroImage:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=85',
  venue: {
    name: 'The Cedar House',
    address: '48 River Road, Hudson, NY',
    mapUrl: 'https://maps.google.com/?q=Hudson+Valley+New+York',
  },
  schedule: [
    {
      time: '3:30 pm',
      title: 'A warm welcome',
      description: 'Arrive, find a seat, and enjoy a little something to sip.',
    },
    {
      time: '4:00 pm',
      title: 'The ceremony',
      description: 'A few words, a few happy tears, and a promise for always.',
    },
    {
      time: '5:00 pm',
      title: 'Drinks in the garden',
      description: 'A toast to the good things and the people who make them.',
    },
    {
      time: '6:30 pm',
      title: 'Dinner & dancing',
      description: 'A long table, a good meal, and a dance floor for everyone.',
    },
  ],
  rsvpDeadline: 'August 18, 2027',
  email: 'hello@averyandjordan.com',
  maxGuests: 4,
} as const
