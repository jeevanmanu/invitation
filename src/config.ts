// Everything a guest reads lives in this file. Edit, then run: npm run build
//
// Photos: drop files into src/assets/photos/ and rebuild. Names used:
//   couple.jpg  -> hero arch      groom.jpg -> groom portrait      bride.jpg -> bride portrait
//   gallery-01.jpg, gallery-02.jpg, ... -> gallery (any number)
//   wedding-venue.jpg / reception-venue.jpg -> venue photos
// Music: replace src/assets/music.mp3 with any song you have the right to use.

export const couple = {
  groom: {
    name: 'Akshay Krishna',
    short: 'Akshay',
    initial: 'A',
    role: 'The Groom',
    // from: 'Palakkad',
    intro: "Blessed with my family's love and prayers, I'm beginning a beautiful new chapter of life, and I'd love to have you be a part of it.",
    hobbies: '', // e.g. 'Cricket · Long drives · Filter coffee' (hidden while empty)
    parents: 'Son of Mrs. Bindu K. & Mr. V. Krishnanunni',
    home: '‘Krishnendu’, Sunderesha Villas, Muthukulam, Nurani, Palakkad',
    grandparents: [
      '(Late) Velayudhan & (Late) Madhavi, Naduvathukalam, Vennakkara',
      '(Late) R. Krishnan & Premakumari, Murikkavu, West Yakkara',
    ],
  },
  bride: {
    name: 'Nidhi',
    short: 'Nidhi',
    initial: 'N',
    role: 'The Bride',
    // from: 'Kannur',
    intro: "With my family's love and blessings, I'm beginning a beautiful new journey with Akshay, and I'd love to have you celebrate it with us.",
    hobbies: '',
    parents: 'Daughter of Mrs. Mini P. & Mr. Anil Thampan',
    home: '‘Minisha’, Maruthayi, Mattannur, Kannur',
    grandparents: [
      'Smt. Swarnam Thampan & Late E. K. Padmanabhan Nambiar',
      'Smt. K. Ushadevi & Late E. M. Padmanabha Kurup',
    ],
  },
}

export const invitation = {
  opening: 'Dear family and friends, with hearts full of love and happiness,',
  lines: [
    'We warmly invite you to join us as we begin our beautiful journey together.',
    'Your presence and blessings would make our special days even more memorable.',
    'We cannot wait to celebrate with you.',
  ],
  dates: '24 & 25 January 2027',
  places: 'Kannur & Palakkad',
}

// Replace or add chapters with your own memories (how you met, the engagement, ...).
export const story = [
  { when: 'Once', title: 'Two beginnings', text: 'Two different lives, two different paths, brought together in Bangalore, where our beautiful story began.' },
  { when: 'Then', title: 'Two families', text: 'Our parents and grandparents gave us their love, their values and their prayers. Now they give us their blessings, together.' },
  { when: '24 January', title: 'Our vows', text: 'On the tenth of Makaram, in Kannur, at the muhurtham chosen for us, we will become husband and wife.' },
  { when: '25 January', title: 'Our homecoming', text: 'The very next evening, in Palakkad, we will celebrate our first day as one with everyone we love.' },
  { when: 'Always', title: 'Our forever', text: 'And then, all the ordinary and extraordinary days after. We want you to be part of how it begins.' },
]

export const events = {
  wedding: {
    eyebrow: 'Wedding Ceremony',
    heading: 'The Beginning of Our Forever',
    message: ['We joyfully invite you to witness and bless the beautiful beginning of our journey together as we exchange our vows.', 'Your presence will make this special moment even more meaningful.'],
    day: 'Sunday', date: '24', month: 'January', year: '2027', extra: '1202 Makaram 10',
    time: 'Muhurtham, 11:00 – 11:30 am',
    start: '2027-01-24T11:00:00+05:30',
    venue: 'C. R. Auditorium',
    address: 'Kannur–Mattannur Road, Eachur, Chelora, Kannur, Kerala 670591',
    lat: 11.9023339, lng: 75.4433738,
    directions: 'https://www.google.com/maps/dir//CR+Auditorium,+Kannur+Mattannur+Road,+Eachur,+Chelora,+Keralam+670591/@10.7682044,76.652822,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ba43b65b3740cd5:0xefaf091d7a447a7c!2m2!1d75.4433296!2d11.902512?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    blessing: 'Sharing the happiness: Lakshmi & Relatives',
  },
  reception: {
    eyebrow: 'Wedding Reception',
    heading: 'Let’s Celebrate Together',
    message: ['The celebrations do not end with our wedding!', 'We warmly invite you to join us for an evening of happiness, laughter and celebration as we begin our new chapter together.', 'Come celebrate with us and make beautiful memories.'],
    day: 'Monday', date: '25', month: 'January', year: '2027', extra: '',
    time: '5:00 – 8:00 pm',
    start: '2027-01-25T17:00:00+05:30',
    venue: 'Darsana Event Space',
    address: 'Kannanur, Kuzhalmannam East, Palakkad, Kerala 678702',
    lat: 10.7309016, lng: 76.6115663,
    directions: 'https://www.google.com/maps?sca_esv=98ae31197f05e1c2&rlz=1CDGOYI_enIN984IN984&hl=en-GB&biw=390&bih=675&sxsrf=AKL5yDhtm6_iSNkEEcA4BHlTAzFwmmLkng:1797528827694&kgmid=/g/11q56l8xjr&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&kgs=90217fa8162c7a9a&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KbECLXZKc6g7MSKedLY6chM6&daddr=PJJ6%2B866,+Kuzhalmannam+East,+Keralam+678702', // the link from the QR code on the printed card
    blessing: 'With best compliments from Aswani, Sreekuttan, Family & Friends',
  },
}

export const contacts = ['99617 54642', '95672 08828'] // as printed on the reception card

export const shareText = `Akshay Krishna & Nidhi warmly invite you to celebrate with them.

Wedding: Sunday, 24 January 2027
Muhurtham 11:00 - 11:30 am
C. R. Auditorium, Eachur, Kannur
${events.wedding.directions}

Reception: Monday, 25 January 2027
5:00 - 8:00 pm
Darsana Event Space, Kannanur, Palakkad
${events.reception.directions}`
