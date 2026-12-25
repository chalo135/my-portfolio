import type { WorkCopy } from './work'

export const workContent: WorkCopy = {
  heading: 'Work',
  note: "some of the things I've built",
  sticky: '{count} projects',
  visitSite: 'Visit site',
  opensNewTab: '(opens in a new tab)',
  builtWith: 'Built with',
  techHeading: 'What I work with',
  techIntro: "What I've used on the projects above, plus what I'm learning.",
  till: {
    intro: 'Try it. One sale prints the receipt, takes the item out of stock and updates the accounts.',
    button: 'Sell brake pads',
    note: 'go on, sell a few',
    shop: 'Salio Demo Shop',
    saleNumber: 'Sale',
    item: 'Brake pads, Boxer',
    total: 'Total',
    left: 'left in stock',
    books: 'The accounts',
    account: 'Account',
    debit: 'Debit',
    credit: 'Credit',
    cash: 'Cash',
    sales: 'Sales',
    costOfGoods: 'Cost of goods',
    stockAccount: 'Stock',
    balanced: 'Balanced',
    demo: 'A small demo with made-up numbers. It works the way Salio does.',
    announce: 'Sold. {left} left in stock. Debits and credits are both {total} shillings.',
  },
  hire: {
    heading: 'Need something like this?',
    body: 'Tell me what your business does and what slows it down. I reply by WhatsApp or email.',
    whatsapp: 'WhatsApp me',
    contact: 'Write me a note',
    whatsappText: "Hi Chalo, I saw your work on charlesndirangu.com. I'd like to talk about ",
  },
  projects: {
    salio: {
      title: 'Salio',
      tag: 'my own product',
      descriptor:
        "A point of sale for small Kenyan shops. The sale, the stock and the accounts are saved together, so there's no second set of books to keep.",
      imageAlt:
        "Salio's sales screen: a parts list on the left and a KES 5,550 cart with cash, M-Pesa and credit buttons",
    },
    pharimz: {
      title: 'Pharimz Creatives',
      tag: 'client work',
      descriptor: 'An online shop for hoodies and football jerseys, with M-Pesa, PayPal and card checkout.',
      imageAlt: "The Pharimz Creatives home page: the shop's name in large letters beside a photo of hoodies on hangers",
    },
    'jade-wears': {
      title: 'Jade Wears',
      tag: 'client work',
      descriptor:
        'An online shop for perfumes, notebooks, slippers and small gifts, sorted so shoppers can browse by category.',
      imageAlt:
        'The Jade Wears home page: the line "Little things that feel like you" beside a photo of perfume, a notebook and fluffy slippers',
    },
    'kahawa-smart': {
      title: 'Kahawa Smart',
      tag: 'university project',
      descriptor:
        'Take a photo of a coffee leaf and it checks for leaf rust, then an AI advisor explains what to do next.',
      imageAlt:
        "Kahawa Smart's leaf scan: a photo of a spotted coffee leaf, the result Coffee Leaf Rust, and a chat with the AI advisor",
    },
    'car-moto': {
      title: 'Car Moto',
      descriptor:
        'A website for a car dealer. Buyers browse second-hand cars and spare parts, then ask about them on WhatsApp.',
      imageAlt:
        'The car dealer\'s home page: the line "Drive Your Dream. Own It Today." above buttons to browse cars and shop parts',
    },
    agrofert: {
      title: 'AgroFert',
      descriptor: 'A company website for a fertilizer manufacturer.',
      imageAlt:
        'The fertilizer company\'s home page: the line "Growing stronger farms" beside a drawing of green fields',
    },
  },
}
