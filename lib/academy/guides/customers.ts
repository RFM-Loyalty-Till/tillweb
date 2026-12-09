import type { AcademyGuide } from '../types'

const VIDEO_BASE = 'https://qrhdoknzgtrzfqbvrmpl.supabase.co/storage/v1/object/public/till-academy/videos'

export const customersGuides: AcademyGuide[] = [
  {
    slug: 'create-a-customer',
    title: 'Add a customer',
    summary: 'Save a guest’s name, phone, email, address and notes, so staff can find them by phone on the POS.',
    intro: [
      'Save regular guests and delivery customers as customers. Their details are then ready for the next order, and their profile collects their visits, orders and loyalty points.',
      'Only the full name is required. Add the phone number with the country code: staff can find the guest by phone on the POS. The address is used for delivery orders, and notes are for allergies or preferences the team should know.',
      'After you tap Create Customer, the customer is in the list. Search by name or phone to find them, and tap the name to open the profile.',
    ],
    topic: 'customers',
    roles: ['cashier', 'manager', 'owner'],
    level: 'everyday',
    tags: ['customer', 'phone', 'address', 'loyalty'],
    video: { src: `${VIDEO_BASE}/create-a-customer.mp4`, poster: '/academy/posters/create-a-customer.jpg', seconds: 47.2 },
    steps: [
      {
        title: 'Open Customers',
        detail: 'Tap Customers in the left menu.',
        at: 2.6,
      },
      {
        title: 'Tap Add Customer',
        detail: 'It is at the top of the Customers page.',
        at: 6.8,
      },
      {
        title: 'Type the full name',
        detail: 'This is the only field you must fill.',
        at: 11,
      },
      {
        title: 'Add the phone number',
        detail: 'With the country code. Staff can find the guest by phone on the POS.',
        at: 15.2,
      },
      {
        title: 'Add an email (optional)',
        detail: 'For receipts and offers.',
        at: 19.4,
      },
      {
        title: 'Add the address',
        detail: 'Used for delivery orders.',
        at: 23.6,
      },
      {
        title: 'Add notes (optional)',
        detail: 'Allergies or preferences the team should know.',
        at: 27.8,
      },
      {
        title: 'Tap Create Customer',
        detail: 'The customer is saved and added to the list.',
        at: 32,
      },
      {
        title: 'Tap the name to open the profile',
        detail: 'Search by name or phone to find a customer fast.',
        at: 36.2,
      },
    ],
    goodToKnow: [
      {
        title: 'Many customers at once',
        detail: 'To add a whole list, use Import Excel on the Customers page instead.',
      },
    ],
    related: ['add-customer-to-order', 'import-customers', 'delivery-order'],
    order: 1,
    updated: '2026-12-08',
  },
  {
    slug: 'import-customers',
    title: 'Import customers',
    summary: 'Add many customers at once from Till’s Excel template. A phone number already saved updates that customer.',
    intro: [
      'Moving from another system, or keeping a list of regulars in a spreadsheet? Import them in one go instead of typing each one.',
      'Download the template first, so the columns are right, and fill one customer per row. When you choose the file, nothing is saved yet: Till shows each row as New or Update, and any errors, so you can check before you import.',
      'A phone number that is already saved updates that customer, so you do not get duplicates. Tap Import to save, and the message says how many customers were added and updated.',
    ],
    topic: 'customers',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['customer', 'import', 'phone'],
    video: { src: `${VIDEO_BASE}/import-customers.mp4`, poster: '/academy/posters/import-customers.jpg', seconds: 47.2 },
    steps: [
      {
        title: 'Tap Download Template',
        detail: 'You get an Excel file with the right columns and an example sheet.',
        at: 2.6,
      },
      {
        title: 'Tap Import Excel',
        detail: 'It is next to Download Template.',
        at: 6.8,
      },
      {
        title: 'Read the import rules',
        detail: 'A phone that is already saved updates that customer, no duplicate.',
        at: 11,
      },
      {
        title: 'Tap Choose Excel file',
        detail: 'Pick your filled file: one customer per row. Nothing is saved yet.',
        at: 15.2,
      },
      {
        title: 'Check what will happen',
        detail: 'Each row says New or Update. Here: 3 new customers, no errors.',
        at: 19.4,
      },
      {
        title: 'Tap Import 3 customer(s)',
        detail: 'Now the customers are saved.',
        at: 23.6,
      },
      {
        title: 'The import is done',
        detail: 'The message says how many were added and updated.',
        at: 27.8,
      },
      {
        title: 'Find them in the list',
        detail: 'Search by name or phone. Here: Academy.',
        at: 32,
      },
      {
        title: 'Your customers are saved',
        detail: 'Open any of them to see or edit the details.',
        at: 36.2,
      },
    ],
    goodToKnow: [
      {
        title: 'Edit many customers at once',
        detail: 'Export your customers, change the rows in Excel and import the file again. Rows with a saved phone number update those customers.',
      },
    ],
    related: ['export-customers', 'create-a-customer', 'add-customer-to-order'],
    order: 2,
    updated: '2026-12-08',
  },
  {
    slug: 'export-customers',
    title: 'Export customers',
    summary: 'Save your whole customer list to an Excel file, as a backup, for offers, or to edit and import back.',
    intro: [
      'Export Excel saves your whole customer list in one file. You do not need to search or filter first: the export always includes every customer.',
      'The file has each customer’s name, phone, email, address, notes, loyalty points and status, plus their visits and spend.',
      'Keep it as a backup or use it for offers and mailing. You can also change rows in the file and use Import Excel to update those customers.',
    ],
    topic: 'customers',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['customer', 'export', 'loyalty'],
    video: { src: `${VIDEO_BASE}/export-customers.mp4`, poster: '/academy/posters/export-customers.jpg', seconds: 34.6 },
    steps: [
      {
        title: 'Open Customers',
        detail: 'Tap Customers in the left menu.',
        at: 2.6,
      },
      {
        title: 'No need to search or filter',
        detail: 'Export Excel always saves your whole customer list.',
        at: 6.8,
      },
      {
        title: 'Tap Export Excel',
        detail: 'It is at the top of the Customers page.',
        at: 11,
      },
      {
        title: 'The Excel file is downloaded',
        detail: 'The message says how many customers went into the file.',
        at: 15.2,
      },
      {
        title: 'What is in the file',
        detail: 'Name, phone, email, address, notes, points and status, plus visits and spend.',
        at: 19.4,
      },
      {
        title: 'Edit and import it back',
        detail: 'Change rows in the file, then use Import Excel to update customers.',
        at: 23.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Check the count',
        detail: 'The message after the export says how many customers went into the file.',
      },
    ],
    related: ['import-customers', 'create-a-customer', 'add-customer-to-order'],
    order: 3,
    updated: '2026-12-08',
  },
]
