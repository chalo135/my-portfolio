import type { PagesContent } from './pages'

export const pagesContent: PagesContent = {
  meta: {
    home: {
      title: 'Charles Ndirangu (Chalo) | Software Developer in Nairobi',
      description:
        "I'm Charles Ndirangu Mwangi, a software developer in Nairobi, Kenya. I build online shops with M-Pesa checkout and point-of-sale systems.",
    },
    work: {
      title: 'Projects: POS and M-Pesa Shops | Charles Ndirangu',
      description:
        'Six projects by Charles Ndirangu: the Salio point of sale, online shops with M-Pesa checkout, and an app that spots coffee leaf rust.',
    },
    about: {
      title: 'About Charles Ndirangu (Chalo), Software Developer',
      description:
        'Charles Ndirangu Mwangi builds software for small Kenyan businesses. BSc Computer Technology, Multimedia University of Kenya. Download my CV.',
    },
    contact: {
      title: 'Hire a Software Developer in Nairobi | Charles Ndirangu',
      description:
        'Hiring, or need a website, online shop or point of sale in Kenya? Email or WhatsApp Charles Ndirangu in Nairobi.',
    },
  },

  notFound: {
    title: 'Nothing here',
    body: "This page doesn't exist.",
    back: 'Back home',
  },

  error: {
    title: 'Something went wrong.',
    body: 'The page could not load. Try again.',
    retry: 'Try again',
    home: 'Back home',
  },
}
