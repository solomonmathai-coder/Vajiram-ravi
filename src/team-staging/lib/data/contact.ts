// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): lib/data/contact.js. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
// Contact us: the centre's address, hours, phone, email, map links and photo (ContactUs.jsx).

export const QUERY = 'Vajiram+%26+Ravi,+1-B%2F7+Pusa+Road,+Old+Rajinder+Nagar,+New+Delhi+110060';

export const CENTRE = {
  name: 'Vajiram & Ravi, New Delhi',
  address: '1-B/7, Pusa Road, Old Rajinder Nagar, New Delhi 110060',
  near: ['Next to Gate 5 of Karol Bagh Metro Station,', 'near pillar 103'],
  hours: 'Mon – Sat, 9 am – 7 pm',
  phone: { label: '080-6220-6330', href: 'tel:+918062206330' },
  email: 'admissions@vajiramandravi.com',
  maps: `https://www.google.com/maps/search/?api=1&query=${QUERY}`,
  embed: `https://www.google.com/maps?q=${QUERY}&z=16&output=embed`,
};

export const PHOTO = { src: '/assets/img/photos/campus-building.webp', w: 800, h: 400 };

export const WHATSAPP = 'https://wa.me/918062206330?text=Hello%2C%20I%20would%20like%20to%20know%20about%20UPSC%20programmes%20at%20Vajiram%20%26%20Ravi';

export const CONTACT_PAGE = {
  title: 'Contact us | Vajiram & Ravi IAS Institute',
  description: 'Call, WhatsApp, email or visit Vajiram & Ravi at 1-B/7 Pusa Road, Old Rajinder Nagar, New Delhi, or book a free call with a counsellor.',
  crumbs: [['/', 'Home'], [null, 'Contact us']],
  heading: 'Contact us',
  intro: 'Call, message or visit us in New Delhi, or leave your number and a counsellor will call you back.',
  reach: {
    label: 'Get in touch',
    title: 'Reach us the way that suits you.',
    intro: 'Our team answers questions on programmes, batches, fees and admissions, Monday to Saturday, 9 am to 7 pm.',
  },
  visit: { title: 'Visit our centre', intro: 'Drop in at our New Delhi campus, a short walk from Karol Bagh Metro.' },
};
