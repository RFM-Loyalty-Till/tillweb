import type { AcademyTopicInfo } from './types'

export const topics: AcademyTopicInfo[] = [
  {
    slug: 'getting-started',
    name: 'Shifts, cash and the day',
    description: 'Open and close your shift, hand the till to the next person, record cash in and out of the drawer, open and close the day, and fix the opening float.',
  },
  {
    slug: 'orders',
    name: 'Take orders',
    description: 'Ring up takeaway, dine-in and delivery orders, with options, notes, customers and items that are not on the menu, and change an order’s type.',
  },
  {
    slug: 'payments',
    name: 'Take payment',
    description: 'Take cash and card, add tips, split a bill, apply discounts, charge an order to a customer’s account and correct how an order was paid.',
  },
  {
    slug: 'tables',
    name: 'Run your tables',
    description: 'Add rounds, print the bill, move guests or just some of their items, keep a waiting list and park orders while the room is busy.',
  },
  {
    slug: 'order-management',
    name: 'Find and fix orders',
    description: 'Look up past orders, save your filters, export orders to Excel, reprint receipts, void items or whole orders the kitchen already has, and refund paid orders in full or in part.',
  },
  {
    slug: 'menu',
    name: 'Build your menu',
    description: 'Add items and categories, change prices, set up options, sizes and photos, mark items sold out, create discounts, import and export your menu, and give each order source its own menu and prices.',
  },
  {
    slug: 'customers',
    name: 'Customers',
    description: 'Add customers one at a time, import a list from Excel and export your customer list.',
  },
  {
    slug: 'setup',
    name: 'Staff, tables and QR codes',
    description: 'Add staff, change their PIN or deactivate them, decide what each role can do, create tables and floors, arrange the floor plan and make table QR codes.',
  },
  {
    slug: 'settings',
    name: 'Company and device settings',
    description: 'Update your company details and business day cut-off, choose which delivery platforms show on the POS and what each takes in commission, set up terminals and printers, set the language and light or dark screens, and switch off a device you no longer use.',
  },
  {
    slug: 'kitchen-stock',
    name: 'Kitchen and stock',
    description: 'Set up kitchen stations and send items to them, work tickets on the Kitchen Display, add recipes and sub-recipes, count your stock, add suppliers, request stock and record deliveries, by hand or from an invoice photo.',
  },
  {
    slug: 'reports',
    name: 'Read your reports',
    description: 'Follow the day on the Dashboard, check the day’s sales, find your best sellers, review voids and refunds, read the Z report before you close and get reports by email.',
  },
]
