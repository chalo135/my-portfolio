import type { ProjectPagesCopy } from './projects'

export const projectPagesContent: ProjectPagesCopy = {
  hardPart: 'The hard part',
  builtWith: 'Built with',
  back: 'Back to all {count} projects',
  howBuilt: 'How I built it',
  pages: {
    salio: {
      meta: {
        title: 'Salio, a Point of Sale for Kenyan Shops | Charles Ndirangu',
        description:
          "How I'm building Salio, a point of sale that saves each sale, its stock change and its accounting entry together. C#, .NET and PostgreSQL.",
      },
      heading: 'A till that keeps its own books',
      intro: [
        "A shop that sells on one system and keeps its accounts on another has to copy numbers between them, and that's where mistakes get in. Salio has one set of books.",
        "When a cashier rings up a sale, Salio saves the receipt, the stock change and the accounting entry together. If one part fails, none of it is saved, so the stock and the accounts can't drift apart.",
      ],
      hardPart: [
        "Money. Salio stores every amount in whole cents, so rounding can't lose a shilling. Each accounting entry is checked before it's saved, and one that doesn't balance is refused. More than 200 automated tests guard rules like these.",
        "It's shaped around my family's motorcycle spare-parts shop, and it has to be easy enough for my parents to use. I'm still building it.",
      ],
    },
    pharimz: {
      meta: {
        title: 'Pharimz Creatives, an Online Shop with M-Pesa | Charles Ndirangu',
        description:
          'How I added M-Pesa, PayPal and card payments to Pharimz Creatives, an online clothing shop, and kept each customer to their own orders.',
      },
      heading: 'An online shop that takes M-Pesa',
      intro: [
        'Pharimz Creatives sells hoodies and football jerseys, priced in Kenyan shillings. I connected three ways to pay: M-Pesa, PayPal and cards. With M-Pesa, the customer gets a prompt on their phone and enters their PIN there.',
      ],
      hardPart: [
        'Making it safe. Anyone can try sending a shop a fake "payment received" message, or changing a number in a link to open someone else\'s order. I added checks so neither works, and database rules so each customer can only read their own records.',
      ],
    },
    'kahawa-smart': {
      meta: {
        title: 'Kahawa Smart, a Coffee Leaf Rust Checker | Charles Ndirangu',
        description:
          'How I built Kahawa Smart, a university project that checks a photo of a coffee leaf for rust and answers questions about treatment.',
      },
      heading: 'Checking a coffee leaf with a phone camera',
      intro: [
        'Coffee leaf rust is a fungus that attacks coffee plants. With Kahawa Smart, a farmer takes a photo of a leaf and sees whether it looks healthy or shows signs of rust.',
        'I trained an image model on photos of healthy and rusted leaves, and built the Python service that runs it. An AI advisor then answers questions about treatment. It searches a set of documents on coffee leaf rust before it replies.',
      ],
      hardPart: [
        "Farms don't always have signal. When the phone is offline, the advisor shows general advice saved on the device and says that's what it is.",
        "This was my university project. A photo check is a first look. It doesn't replace an agricultural officer.",
      ],
    },
  },
}
