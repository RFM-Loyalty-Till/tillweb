import type { AcademyGuide } from '../types'

const VIDEO_BASE = 'https://qrhdoknzgtrzfqbvrmpl.supabase.co/storage/v1/object/public/till-academy/videos'

export const settingsGuides: AcademyGuide[] = [
  {
    slug: 'update-company-info',
    title: 'Update company info',
    summary: 'Change your logo, address and phone in Company, and choose which of them print on receipts.',
    intro: [
      'Your company details print on receipts, so keep them right when you move, change number or get a new logo.',
      'In the back office, open Company and tap Edit Company Info. Replace Logo takes a JPG, PNG or WebP picture up to 5MB. Type the address as it should print, and put the mobile number in Phone. Then tap Save Changes: the details are saved for every outlet.',
      'What prints is set in Settings > Receipt Settings. Branding prints your logo and name, and Show Phone prints your number. Turn the contact details on or off there.',
    ],
    topic: 'settings',
    roles: ['owner'],
    level: 'advanced',
    tags: ['settings', 'receipt', 'company'],
    video: { src: `${VIDEO_BASE}/update-company-info.mp4`, poster: '/academy/posters/update-company-info.jpg', seconds: 38.8 },
    steps: [
      {
        title: 'Open Company, tap Edit Company Info',
        detail: 'Company is in the back office menu on the left.',
        at: 2.6,
      },
      {
        title: 'Change the logo with Replace Logo',
        detail: 'Pick a JPG, PNG or WebP picture, up to 5MB.',
        at: 6.8,
      },
      {
        title: 'Edit the Address',
        detail: 'Type the address as it should print. Here: add a comma.',
        at: 11,
      },
      {
        title: 'The mobile number goes in Phone',
        detail: 'Change it the same way if your number changes.',
        at: 15.2,
      },
      {
        title: 'Then tap Save Changes',
        detail: 'Your new details are saved for every outlet.',
        at: 19.4,
      },
      {
        title: 'Receipts print your logo and name',
        detail: 'In Settings > Receipt Settings, under Branding.',
        at: 23.6,
      },
      {
        title: 'Show Phone prints your number',
        detail: 'Turn the contact details on or off for receipts here.',
        at: 27.8,
      },
    ],
    goodToKnow: [
      {
        title: 'Change them any time',
        detail: 'Come back to Company and tap Edit Company Info whenever your details change.',
      },
    ],
    related: ['set-cut-off-time', 'printer-settings', 'reprint-a-receipt'],
    order: 1,
    updated: '2026-12-08',
  },
  {
    slug: 'set-cut-off-time',
    title: 'Set the business day cut-off',
    summary: 'Choose when your business day ends, so sales after midnight count for the day before in reports and dashboards.',
    intro: [
      'If you trade past midnight, a sale at 1:00 AM belongs to last night’s takings, not to the new day. The cut-off time decides that: orders placed before it belong to the previous business day.',
      'Business Day Settings are on the Company page in the back office. The current setting shows when the day ends now. Pick a new Business Day Cutoff Time: Midnight, 3:00 AM, 5:00 AM (Recommended) or 6:00 AM. Choose a time after you close for good.',
      'Tap Save Cutoff Time. Reports and dashboards use the new time from then on.',
    ],
    topic: 'settings',
    roles: ['owner'],
    level: 'advanced',
    tags: ['settings', 'reports', 'end-of-day', 'daily-session'],
    video: { src: `${VIDEO_BASE}/set-cut-off-time.mp4`, poster: '/academy/posters/set-cut-off-time.jpg', seconds: 34.6 },
    steps: [
      {
        title: 'Open Company in the back office',
        detail: 'Business Day Settings are further down this page.',
        at: 2.6,
      },
      {
        title: 'What the cut-off time does',
        detail: 'Sales after midnight count for the day before, until this time.',
        at: 6.8,
      },
      {
        title: 'Check the current setting',
        detail: 'Here the business day ends at 5:00 AM the next morning.',
        at: 11,
      },
      {
        title: 'Find the Business Day Cutoff Time',
        detail: 'Midnight, 3:00 AM, 5:00 AM (Recommended) or 6:00 AM.',
        at: 15.2,
      },
      {
        title: 'Pick the time you close for good',
        detail: 'Here: 6:00 AM, so a 4:00 AM sale counts for yesterday.',
        at: 19.4,
      },
      {
        title: 'Then tap Save Cutoff Time',
        detail: 'Reports and dashboards use the new time from then on.',
        at: 23.6,
      },
    ],
    goodToKnow: [
      {
        title: 'An example',
        detail: 'With a 6:00 AM cut-off, a sale at 4:00 AM counts for yesterday.',
      },
    ],
    related: ['close-the-day', 'read-the-z-report', 'update-company-info'],
    order: 2,
    updated: '2026-12-08',
  },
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
    order: 3,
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
    order: 4,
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
    order: 5,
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
    order: 6,
    updated: '2026-12-08',
  },
  {
    slug: 'terminal-settings',
    title: 'Set up a terminal',
    summary: 'Choose which payment methods a POS device takes and what it may do, such as voiding orders or applying discounts.',
    intro: [
      'Each POS device has its own settings in the back office. They decide how the device takes payment and which jobs can be done on it, whoever is signed in.',
      'Open the device from Terminals with Details, then the Settings tab. Payment Methods turns Cash and Card on or off, and at least one must stay on. Device Permissions has three switches: Can Manage Sessions, Can Void Orders and Can Apply Discounts.',
      'These switches apply to the device, not to a person. Untick Can Void Orders and nobody can void orders on that device. Tap Save Settings, and the change reaches the device when it next syncs.',
    ],
    topic: 'settings',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['devices', 'settings', 'permissions', 'void', 'discount'],
    video: { src: `${VIDEO_BASE}/terminal-settings.mp4`, poster: '/academy/posters/terminal-settings.jpg', seconds: 43 },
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
        title: 'Tap Details',
        detail: 'It opens everything about this one device.',
        at: 11,
      },
      {
        title: 'Open the Settings tab',
        detail: 'Next to Overview at the top of the window.',
        at: 15.2,
      },
      {
        title: 'Choose the payment methods',
        detail: 'Tick Cash, Card, or both. At least one must stay on.',
        at: 19.4,
      },
      {
        title: 'Choose what this device may do',
        detail: 'Manage sessions, void orders, apply discounts.',
        at: 23.6,
      },
      {
        title: 'Untick Can Void Orders',
        detail: 'Now nobody can void orders on this device.',
        at: 27.8,
      },
      {
        title: 'Tap Save Settings',
        detail: 'The change reaches the device when it next syncs.',
        at: 32,
      },
    ],
    goodToKnow: [
      {
        title: 'For one person, use roles',
        detail: 'The device switches cover everyone on that device. To decide what each person may do, see Set role permissions.',
      },
    ],
    related: ['set-role-permissions', 'deactivate-a-device', 'void-a-whole-order'],
    order: 7,
    updated: '2026-12-08',
  },
  {
    slug: 'printer-settings',
    title: 'Set up printers',
    summary: 'Pick the receipt, bill and kitchen printers on the computer they are connected to, test them and save.',
    intro: [
      'Till prints three kinds of paper: the receipt after the guest has paid, the bill before payment, and kitchen tickets (KOT) for the cooks. Each has its own tab in Settings > Printer Settings, and each can go to its own printer.',
      'Set printers up on the computer the printers are attached to. Printing needs the QZ Tray app on that computer: check it shows as connected, and tap Reconnect if not. Then pick the printer and paper width on each tab, and print a test.',
      'On the Bill Printer tab, the print device can send bills from tablets to a printer of their own. On the Kitchen Printer tab, each station, such as the grill or desserts, can print on its own printer. Tap Save Settings after you change anything.',
    ],
    topic: 'settings',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['printing', 'receipt', 'bill', 'kitchen', 'settings'],
    video: { src: `${VIDEO_BASE}/printer-settings.mp4`, poster: '/academy/posters/printer-settings.jpg', seconds: 55.6 },
    steps: [
      {
        title: 'Open Printer Settings',
        detail: 'Settings, then Printer Settings, on the computer with the printers.',
        at: 2.6,
      },
      {
        title: 'Check QZ Tray is connected',
        detail: 'Printing needs the QZ Tray app on this computer. Tap Reconnect if not.',
        at: 6.8,
      },
      {
        title: 'Receipt Printer',
        detail: 'Prints the receipt after the guest has paid.',
        at: 11,
      },
      {
        title: 'Pick the printer',
        detail: 'Printers attached to this computer appear in this list.',
        at: 15.2,
      },
      {
        title: 'Choose the paper width',
        detail: '80mm is the standard roll, 58mm the compact one.',
        at: 19.4,
      },
      {
        title: 'Tap Test Receipt to check',
        detail: 'It prints a sample once a printer is connected.',
        at: 23.6,
      },
      {
        title: 'Bill Printer',
        detail: 'Prints the bill before payment, when a guest asks for the check.',
        at: 27.8,
      },
      {
        title: 'Bills from tablets',
        detail: 'On the print device, give tablet bills their own printer.',
        at: 32,
      },
      {
        title: 'Kitchen Printer',
        detail: 'Prints the kitchen tickets (KOT) for the cooks.',
        at: 36.2,
      },
      {
        title: 'Send each station to a printer',
        detail: 'Grill, desserts and so on can each print on their own printer.',
        at: 40.4,
      },
      {
        title: 'Tap Save Settings',
        detail: 'After you change anything, this keeps your choices.',
        at: 44.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Paper width',
        detail: '80mm is the standard roll and 58mm the compact one. Pick the width that is in the printer.',
      },
    ],
    troubleshooting: [
      {
        title: 'No printers in the list',
        detail: 'The list shows printers attached to this computer through QZ Tray. Check QZ Tray is running and connected, then tap Reconnect.',
      },
    ],
    related: ['print-the-bill', 'reprint-a-receipt', 'create-a-kitchen-station'],
    order: 8,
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
    order: 9,
    updated: '2026-12-08',
  },
]
