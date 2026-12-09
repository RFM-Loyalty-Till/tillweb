import type { AcademyGuide } from '../types'

const VIDEO_BASE = 'https://qrhdoknzgtrzfqbvrmpl.supabase.co/storage/v1/object/public/till-academy/videos'

export const settingsGuides: AcademyGuide[] = [
  {
    slug: 'enable-disable-order-source',
    title: 'Turn order sources on or off',
    summary: 'Choose which delivery platforms staff can pick as the order source on the POS, for every till at once.',
    intro: [
      'When you take a delivery order on the POS, staff pick where it came from: Talabat, Careem Now, Deliveroo and others. Keep that list to the platforms you actually use, so nobody picks the wrong one in a rush.',
      'Each platform has a switch under Settings > POS Order Sources. A coloured switch means on, and the platform is listed on the POS. A grey switch means off, and it is hidden.',
      'A tap saves straight away and applies to the whole company: every user and every till sees the same list. Tap again to switch it back.',
    ],
    topic: 'settings',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['aggregator', 'order-sources', 'delivery', 'settings'],
    video: { src: `${VIDEO_BASE}/enable-disable-order-source.mp4`, poster: '/academy/posters/enable-disable-order-source.jpg', seconds: 43 },
    steps: [
      {
        title: 'Open Settings > POS Order Sources',
        detail: 'Every delivery platform has its own switch.',
        at: 2.6,
      },
      {
        title: 'A coloured switch means on',
        detail: 'Talabat is on, so staff can pick it on the POS.',
        at: 6.8,
      },
      {
        title: 'A grey switch means off',
        detail: 'Keeta is off, so it is hidden on the POS.',
        at: 11,
      },
      {
        title: 'Tap a switch to turn it off or on',
        detail: 'It saves straight away for every till. Tap again to switch it back.',
        at: 15.2,
      },
      {
        title: 'It applies to the whole company',
        detail: 'Every user and every till sees the same list.',
        at: 19.4,
      },
      {
        title: 'On the POS, tap Delivery',
        detail: 'The Order Source list appears in the cart.',
        at: 23.6,
      },
      {
        title: 'Only switched-on platforms are listed',
        detail: 'Talabat, Careem Now, Deliveroo and more. Keeta is not there.',
        at: 27.8,
      },
      {
        title: 'Pick the platform for the order',
        detail: 'Here: Talabat.',
        at: 32,
      },
    ],
    goodToKnow: [
      {
        title: 'The menu can follow the platform',
        detail: 'Picking a platform can switch the menu. Picking Talabat here brings up the Talabat Prices menu, so check the menu name above the items before you add them.',
      },
    ],
    related: ['delivery-order', 'aggregator-commission', 'menus-by-order-source'],
    order: 1,
    updated: '2026-12-08',
  },
  {
    slug: 'aggregator-commission',
    title: 'Set aggregator commission',
    summary: 'Record what Talabat, Careem and other delivery platforms keep from each order, so reports show your real revenue.',
    intro: [
      'Delivery platforms keep part of every order they send you. Tell Till what each one takes, and the Aggregator Report shows the commission and the net revenue left for you.',
      'Each platform has its own card in Settings > Aggregator Commission. Choose the type: Percentage of order, Fixed amount or No commission. Then type the rate and tap Save on that card.',
      'A new rate applies to new orders only. Orders already placed keep the rate they were placed with, so past reports do not change.',
    ],
    topic: 'settings',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['aggregator', 'commission', 'delivery', 'reports', 'settings'],
    video: { src: `${VIDEO_BASE}/aggregator-commission.mp4`, poster: '/academy/posters/aggregator-commission.jpg', seconds: 43 },
    steps: [
      {
        title: 'Open Settings > Aggregator Commission',
        detail: 'Each delivery platform has its own card.',
        at: 2.6,
      },
      {
        title: 'Find the platform, here Talabat',
        detail: 'Careem, Deliveroo, Noon Food, Uber Eats and more are listed too.',
        at: 6.8,
      },
      {
        title: 'Choose the Type',
        detail: 'Percentage of order, Fixed amount or No commission.',
        at: 11,
      },
      {
        title: 'Type the Rate (%)',
        detail: 'The percentage the platform keeps. Here: 25.',
        at: 15.2,
      },
      {
        title: 'Tap Save on that card',
        detail: 'New orders use the new rate. Past orders keep their old rate.',
        at: 19.4,
      },
      {
        title: 'Commission shows in the Aggregator Report',
        detail: 'Open Reports > Aggregator Report.',
        at: 23.6,
      },
      {
        title: 'See commission and net revenue',
        detail: 'Total Commission is what platforms kept. Net Revenue is what is left.',
        at: 27.8,
      },
      {
        title: 'Each platform on its own line',
        detail: 'Orders, sales, commission rate and commission per platform.',
        at: 32,
      },
    ],
    goodToKnow: [
      {
        title: 'Save each card',
        detail: 'Every platform card has its own Save button. Tap Save on the card you changed.',
      },
      {
        title: 'Compare periods',
        detail: 'In the Aggregator Report, pick a date range at the top to see what each platform cost you over that time.',
      },
    ],
    related: ['enable-disable-order-source', 'delivery-order', 'view-sales-report'],
    order: 2,
    updated: '2026-12-08',
  },
  {
    slug: 'change-language',
    title: 'Change the language',
    summary: 'Switch the POS between English and Arabic from your profile menu. The choice is kept on this device only.',
    intro: [
      'Till works in English and Arabic. Each person can switch the POS to the language they read best, from the menu under their name.',
      'In Arabic, buttons and menus are in Arabic and the screen reads right to left, so things swap sides: your name moves to the top left.',
      'The language is saved on this device only. It does not change the language for anyone else or on any other till.',
    ],
    topic: 'settings',
    roles: ['cashier', 'waiter', 'manager', 'owner'],
    level: 'basics',
    tags: ['language', 'arabic', 'settings'],
    video: { src: `${VIDEO_BASE}/change-language.mp4`, poster: '/academy/posters/change-language.jpg', seconds: 34.6 },
    steps: [
      {
        title: 'Tap your name at the top right',
        detail: 'It opens your profile menu.',
        at: 2.6,
      },
      {
        title: 'Find Language in the menu',
        detail: 'It shows the language in use now: English.',
        at: 6.8,
      },
      {
        title: 'Pick العربية (Arabic)',
        detail: 'The screen switches straight away.',
        at: 11,
      },
      {
        title: 'The POS is now in Arabic',
        detail: 'Buttons and menus are in Arabic and read right to left.',
        at: 15.2,
      },
      {
        title: 'To switch back, tap your name',
        detail: 'In Arabic it moves to the top left.',
        at: 19.4,
      },
      {
        title: 'Pick English',
        detail: 'Your choice is kept on this device.',
        at: 23.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Lost in the other language?',
        detail: 'Tap your name, top right in English or top left in Arabic, and pick the language in the same menu.',
      },
    ],
    related: ['dark-and-light-mode', 'switch-user-and-clock-in', 'open-shift'],
    order: 3,
    updated: '2026-12-08',
  },
  {
    slug: 'dark-and-light-mode',
    title: 'Switch dark and light mode',
    summary: 'Turn the POS dark for a dim room, or light for daylight, from your profile menu. Only the colours change.',
    intro: [
      'A bright white screen glares in a dim room at night, and a dark one can be hard to read in daylight. Switch the POS between dark and light to suit the room.',
      'Everything works the same in both. Only the colours change: the menu, search and cart go dark too, and item pictures and prices stay easy to read.',
      'The choice is saved on this device only, so each till can suit the spot where it stands.',
    ],
    topic: 'settings',
    roles: ['cashier', 'waiter', 'manager', 'owner'],
    level: 'basics',
    tags: ['dark-mode', 'display', 'settings'],
    video: { src: `${VIDEO_BASE}/dark-and-light-mode.mp4`, poster: '/academy/posters/dark-and-light-mode.jpg', seconds: 34.6 },
    steps: [
      {
        title: 'Tap your name at the top right',
        detail: 'It opens your profile menu.',
        at: 2.6,
      },
      {
        title: 'Tap Dark Mode',
        detail: 'Dark screens are easier on the eyes in a dim room.',
        at: 6.8,
      },
      {
        title: 'The POS is now dark',
        detail: 'Everything works the same, only the colours change.',
        at: 11,
      },
      {
        title: 'Menu, search and cart are dark too',
        detail: 'Item pictures and prices stay easy to read.',
        at: 15.2,
      },
      {
        title: 'To switch back, tap your name',
        detail: 'The same menu now offers Light Mode.',
        at: 19.4,
      },
      {
        title: 'Tap Light Mode',
        detail: 'Bright screens are clearer in daylight.',
        at: 23.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Which one the menu offers',
        detail: 'The profile menu offers Dark Mode while the screen is light, and Light Mode while it is dark.',
      },
    ],
    related: ['change-language', 'open-shift', 'switch-user-and-clock-in'],
    order: 4,
    updated: '2026-12-08',
  },
  {
    slug: 'deactivate-a-device',
    title: 'Deactivate a device',
    summary: 'Switch off a POS terminal you no longer use, so it cannot sell. Its past orders and shifts stay in your reports.',
    intro: [
      'When a till is retired or replaced, deactivate it in the back office. It can no longer be used to sell, and its past orders and shifts stay in your reports.',
      'Terminals lists every POS device. Find the device by its name, which is also shown on the device itself. Online means it is active and can take orders. After you deactivate it, it shows Offline.',
      'Deactivating can be undone. Tap Activate and the device works again after it syncs.',
    ],
    topic: 'settings',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['devices', 'settings', 'security'],
    video: { src: `${VIDEO_BASE}/deactivate-a-device.mp4`, poster: '/academy/posters/deactivate-a-device.jpg', seconds: 34.6 },
    steps: [
      {
        title: 'Open Terminals',
        detail: 'In the back office, Terminals lists every POS device.',
        at: 2.6,
      },
      {
        title: 'Find the device',
        detail: 'Type its name. The name is shown on the device too.',
        at: 6.8,
      },
      {
        title: 'Check its status',
        detail: 'Online means the device is active and can take orders.',
        at: 11,
      },
      {
        title: 'Tap Deactivate',
        detail: 'The red button at the end of its row.',
        at: 15.2,
      },
      {
        title: 'Its status is now Offline',
        detail: 'The device can no longer be used to sell.',
        at: 19.4,
      },
      {
        title: 'To switch it back on, tap Activate',
        detail: 'The green button. The device works again after it syncs.',
        at: 23.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Check the name first',
        detail: 'Device names look alike, for example Device-F20-7377 and Device-F20-6837. Check the name on the device before you tap Deactivate.',
      },
    ],
    related: ['deactivate-a-user', 'switch-user-and-clock-in', 'change-language'],
    order: 5,
    updated: '2026-12-08',
  },
]
