import type { AcademyGuide } from '../types'

const VIDEO_BASE = 'https://qrhdoknzgtrzfqbvrmpl.supabase.co/storage/v1/object/public/till-academy/videos'

export const kitchenStockGuides: AcademyGuide[] = [
  {
    slug: 'use-the-kitchen-display',
    title: 'Use the Kitchen Display',
    summary: 'Work tickets on the kitchen screen: FIRE to start cooking, Ready when it is done, BUMP when it is served.',
    intro: [
      'The Kitchen Display shows every order sent from the POS as a ticket, with the order type, the items, any allergens and how long it has been waiting. The kitchen keeps it open all day.',
      'A ticket moves through three taps. FIRE starts cooking and turns the top of the ticket blue. Ready tells the floor the food can be collected. BUMP marks it served and takes it off the live screen.',
      'Nothing is lost when a ticket is bumped. PAST ORDERS shows the finished tickets, and the arrow button on a ticket brings it back if it was bumped by mistake.',
    ],
    topic: 'kitchen-stock',
    roles: ['kitchen', 'manager'],
    level: 'everyday',
    tags: ['kitchen', 'kds', 'tickets', 'fire', 'bump'],
    video: { src: `${VIDEO_BASE}/use-the-kitchen-display.mp4`, poster: '/academy/posters/use-the-kitchen-display.jpg', seconds: 47.2 },
    steps: [
      {
        title: 'Open Kitchen Display',
        detail: 'It is in the left menu. The kitchen keeps this screen open all day.',
        at: 2.6,
      },
      {
        title: 'Every sent order shows as a ticket',
        detail: 'Newest first, with the order type, number, items and waiting time.',
        at: 6.8,
      },
      {
        title: 'Tap FIRE to start cooking',
        detail: 'FIRE (2) starts both items on this ticket.',
        at: 11,
      },
      {
        title: 'The ticket is now cooking',
        detail: 'The top of the ticket turns blue and the counter shows 2 Cooking.',
        at: 15.2,
      },
      {
        title: 'Tap Ready when the food is done',
        detail: 'This tells the team the order can be picked up.',
        at: 19.4,
      },
      {
        title: 'Tap BUMP when it is served',
        detail: 'The ticket is marked served and leaves the live screen.',
        at: 23.6,
      },
      {
        title: 'Tap PAST ORDERS',
        detail: 'This shows the tickets that are already served.',
        at: 27.8,
      },
      {
        title: 'The finished ticket is here',
        detail: 'It is marked COMPLETE. The arrow button undoes a bump made by mistake.',
        at: 32,
      },
      {
        title: 'Go back to the live tickets',
        detail: 'Tap Back to Active Orders.',
        at: 36.2,
      },
    ],
    goodToKnow: [
      {
        title: 'Counters at the top',
        detail: 'Pending, Cooking and Ready show how many items are in each stage, so the pass can see the load at a glance.',
      },
      {
        title: 'Voided orders',
        detail: 'An order voided on the POS shows on the kitchen screen in red as ORDER VOIDED, so nobody keeps cooking it.',
      },
    ],
    troubleshooting: [
      {
        title: 'A yellow banner says tickets may not have printed',
        detail: 'No kitchen printer confirmed those tickets. Check the printer and reprint if needed, then tap Mark all as received.',
      },
    ],
    related: ['dine-in-order', 'create-a-kitchen-station', 'mark-item-out-of-stock'],
    order: 1,
    updated: '2026-11-24',
  },
  {
    slug: 'count-and-adjust-stock',
    title: 'Count and adjust stock',
    summary: 'After a stock count, set an item to the amount you counted, with a reason, and see the change on record.',
    intro: [
      'The stock level in Till moves by itself with sales and purchases, but shelves and screens drift apart: spills, over-pouring, a delivery nobody entered. A regular count puts the two back in line.',
      'In Inventory, find the item and tap Update Stock. After a count, choose Set Stock Level and type what you counted. Add Stock and Remove Stock change the level by an amount instead.',
      'Every change needs a reason and is recorded with the person and the time. You can read it back in Audit Logs under the Item Stock area.',
    ],
    topic: 'kitchen-stock',
    roles: ['manager', 'owner'],
    level: 'advanced',
    tags: ['inventory', 'stock', 'stock-count', 'audit-log', 'ingredients'],
    video: { src: `${VIDEO_BASE}/count-and-adjust-stock.mp4`, poster: '/academy/posters/count-and-adjust-stock.jpg', seconds: 55.6 },
    steps: [
      {
        title: 'Open Inventory and find the item',
        detail: 'Inventory is in the left menu. Type the item name in the search box.',
        at: 2.6,
      },
      {
        title: 'Check the stock on record',
        detail: 'Till shows 18.5 liters of Fresh Milk. You counted 17 on the shelf.',
        at: 6.8,
      },
      {
        title: 'Tap Update Stock',
        detail: 'It is at the end of the item’s row.',
        at: 11,
      },
      {
        title: 'Choose Set Stock Level',
        detail: 'Use it after a count. Add Stock and Remove Stock change the amount instead.',
        at: 15.2,
      },
      {
        title: 'Type the amount you counted',
        detail: 'Here 17. The new stock shows at the top before you save.',
        at: 19.4,
      },
      {
        title: 'Pick a reason',
        detail: 'Choose Physical count / Audit. Every stock change needs a reason.',
        at: 23.6,
      },
      {
        title: 'Tap Update Stock to save',
        detail: 'The stock level changes right away.',
        at: 27.8,
      },
      {
        title: 'The new quantity is saved',
        detail: 'Fresh Milk now shows 17 liters.',
        at: 32,
      },
      {
        title: 'Open Audit Logs to see the record',
        detail: 'Audit Logs is in the left menu. Every change is listed here.',
        at: 36.2,
      },
      {
        title: 'Set Area to Item Stock',
        detail: 'Now the list shows only stock changes, newest first.',
        at: 40.4,
      },
      {
        title: 'Tap View on the top row',
        detail: 'The row shows who changed the stock and when.',
        at: 44.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Check before you save',
        detail: 'The window shows the current stock and the new stock at the top before you tap Update Stock.',
      },
      {
        title: 'Deliveries are not adjustments',
        detail: 'When stock arrives from a supplier, record a purchase. It raises the stock and updates the item cost as well.',
      },
    ],
    related: ['record-a-purchase', 'mark-item-out-of-stock', 'best-selling-items'],
    order: 2,
    updated: '2026-11-24',
  },
  {
    slug: 'record-a-purchase',
    title: 'Record a purchase',
    summary: 'Enter a supplier delivery with its invoice number, items, quantities and costs, so stock goes up straight away.',
    intro: [
      'When a delivery arrives, record it as a purchase. Stock goes up by what you received, and the cost you paid updates the item’s average cost, which feeds your recipe costs.',
      'Choose the supplier, type the invoice number from their paperwork, then add a line for each product with the quantity received and the cost of one unit. Till works out the line total and tax.',
      'Save & Process receives the stock now. Save as Draft keeps the purchase for later without changing stock.',
    ],
    topic: 'kitchen-stock',
    roles: ['manager', 'owner'],
    level: 'advanced',
    tags: ['purchases', 'suppliers', 'inventory', 'stock', 'invoice', 'costs'],
    video: { src: `${VIDEO_BASE}/record-a-purchase.mp4`, poster: '/academy/posters/record-a-purchase.jpg', seconds: 59.8 },
    steps: [
      {
        title: 'Open Purchases, tap New Purchase',
        detail: 'Purchases is in the left menu. Use it when a delivery arrives.',
        at: 2.6,
      },
      {
        title: 'Choose the supplier',
        detail: 'Tap the Supplier box, then tap the supplier in the list.',
        at: 6.8,
      },
      {
        title: 'Type the supplier’s invoice number',
        detail: 'It is printed on the invoice or delivery note.',
        at: 11,
      },
      {
        title: 'Tap Add Item',
        detail: 'Add one line for each product that was delivered.',
        at: 15.2,
      },
      {
        title: 'Tap Select item',
        detail: 'A list of your stock items opens.',
        at: 19.4,
      },
      {
        title: 'Search and tap the item',
        detail: 'Type part of the name, then tap the item that was delivered.',
        at: 23.6,
      },
      {
        title: 'Enter the quantity received',
        detail: 'Here 60 eggs were delivered.',
        at: 27.8,
      },
      {
        title: 'Enter the cost of one unit',
        detail: 'AED 0.50 per egg. The line total and tax are worked out for you.',
        at: 32,
      },
      {
        title: 'Tap Save & Process',
        detail: 'Stock goes up right away. Save as Draft keeps it for later instead.',
        at: 36.2,
      },
      {
        title: 'Skip the email, or send it',
        detail: 'You can email the order to the supplier from here. Tap Skip.',
        at: 40.4,
      },
      {
        title: 'The purchase is saved as Received',
        detail: 'It is at the top of the list with the supplier, total and amount due.',
        at: 44.6,
      },
      {
        title: 'Stock is updated in Inventory',
        detail: 'The eggs went from 30 to 90 pieces.',
        at: 48.8,
      },
    ],
    goodToKnow: [
      {
        title: 'New supplier?',
        detail: 'Add them first with the Suppliers button on the Purchases page. Then they appear in the Supplier list.',
      },
      {
        title: 'What you owe',
        detail: 'A received purchase shows in the list with its total and the amount still due to the supplier.',
      },
    ],
    troubleshooting: [
      {
        title: 'It says the invoice already exists',
        detail: 'The same invoice number cannot be entered twice for one supplier. Check the list: the delivery may already be recorded.',
      },
      {
        title: 'Entered by mistake',
        detail: 'Open the row menu on the purchase and choose Void Receipt, with a reason. The stock it added is taken back.',
      },
    ],
    related: ['count-and-adjust-stock', 'cash-in-and-out', 'best-selling-items'],
    order: 3,
    updated: '2026-11-24',
  },
  {
    slug: 'create-a-kitchen-station',
    title: 'Add a kitchen station',
    summary: 'Create a station for each part of the kitchen, such as the grill, so its tickets get their own tab on the Kitchen Display.',
    intro: [
      'A station is one part of your kitchen: the grill, the fryer, desserts. Each station gets its own tab on the Kitchen Display, so the cooks there see only the items they make.',
      'Give the station a name the cooks will recognise, pick its type and choose a colour. Tickets for the station show in that colour. The display order decides where its tab sits: lower numbers come first.',
      'A new station is empty. Once it is saved, send items to it by category or one item at a time, and their orders show on its tab.',
    ],
    topic: 'kitchen-stock',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['kitchen', 'kds', 'stations', 'setup'],
    video: { src: `${VIDEO_BASE}/create-a-kitchen-station.mp4`, poster: '/academy/posters/create-a-kitchen-station.jpg', seconds: 51.4 },
    steps: [
      {
        title: 'Open Kitchen Settings',
        detail: 'On the Kitchen Display, tap the gear at the top right.',
        at: 2.6,
      },
      {
        title: 'Tap Add Station',
        detail: 'Each station is one part of your kitchen, like the grill.',
        at: 6.8,
      },
      {
        title: 'Type the station name',
        detail: 'Cooks see this name on their screen. Here: Grill (Academy).',
        at: 11,
      },
      {
        title: 'Pick the station type',
        detail: 'Prep, Grill, Fryer, Salad, Dessert or Expo. Here: Grill.',
        at: 15.2,
      },
      {
        title: 'Choose a display colour',
        detail: 'Tickets for this station show in this colour. Here: orange.',
        at: 19.4,
      },
      {
        title: 'Set the display order',
        detail: 'Lower numbers show first in the station tabs. Here: 2.',
        at: 23.6,
      },
      {
        title: 'Tap Create Station',
        detail: 'The station is saved straight away.',
        at: 27.8,
      },
      {
        title: 'It is in the station list',
        detail: 'Grill Station, orange. Use the pencil to edit it later.',
        at: 32,
      },
      {
        title: 'Tap View Kitchen Display',
        detail: 'Go back to the kitchen screen.',
        at: 36.2,
      },
      {
        title: 'It is a tab on the display',
        detail: 'Tap it to see only the grill items. Next: send items to it.',
        at: 40.4,
      },
    ],
    goodToKnow: [
      {
        title: 'Edit it later',
        detail: 'Every station in Kitchen Settings has a pencil to change its name, type, colour or order.',
      },
    ],
    related: ['assign-station-by-category', 'assign-station-by-item', 'use-the-kitchen-display'],
    order: 4,
    updated: '2026-12-08',
  },
  {
    slug: 'assign-station-by-category',
    title: 'Send a category to a kitchen station',
    summary: 'Route every item in a category to one kitchen station, so their orders show on that station’s tab.',
    intro: [
      'Most kitchens split the work by category: brunch dishes to the grill, salads to the cold section. Set the station on the category once, instead of on each item.',
      'In the category form, pick the station under Kitchen Stations. Apply to all items in this category sends the items already in it to the station. Saving with Update keeps the station as the default for new items you add to the category.',
      'New orders for those items then show on the station’s tab on the Kitchen Display.',
    ],
    topic: 'kitchen-stock',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['kitchen', 'kds', 'stations', 'category', 'catalog'],
    video: { src: `${VIDEO_BASE}/assign-station-by-category.mp4`, poster: '/academy/posters/assign-station-by-category.jpg', seconds: 47.2 },
    steps: [
      {
        title: 'Open the Categories tab',
        detail: 'In Catalog, tap Categories in the tab bar.',
        at: 2.6,
      },
      {
        title: 'Find the category',
        detail: 'Type its name. Here: Brunch (Academy).',
        at: 6.8,
      },
      {
        title: 'Tap Edit',
        detail: 'Edit is on the right of the category row.',
        at: 11,
      },
      {
        title: 'Pick the kitchen station',
        detail: 'Under Kitchen Stations, tap the station. Here: Grill (Academy).',
        at: 15.2,
      },
      {
        title: 'Tap Apply to all items',
        detail: 'Every item already in the category now goes to this station.',
        at: 19.4,
      },
      {
        title: 'The items are updated',
        detail: 'The message says how many items now go to the grill.',
        at: 23.6,
      },
      {
        title: 'Tap Update to save',
        detail: 'This keeps the station as the default for new items in the category.',
        at: 27.8,
      },
      {
        title: 'Open it again to check',
        detail: 'Tap Edit on Brunch (Academy).',
        at: 32,
      },
      {
        title: 'Grill (Academy) is selected',
        detail: 'New orders for these items show on the Grill tab of the Kitchen Display.',
        at: 36.2,
      },
    ],
    goodToKnow: [
      {
        title: 'One item can be different',
        detail: 'To send a single item somewhere else, change it in the item form on the Kitchen tab. An item setting wins over its category default.',
      },
      {
        title: 'More than one station',
        detail: 'Hold Ctrl (Cmd on a Mac) to select more than one station in the list.',
      },
    ],
    related: ['create-a-kitchen-station', 'assign-station-by-item', 'use-the-kitchen-display'],
    order: 5,
    updated: '2026-12-08',
  },
  {
    slug: 'assign-station-by-item',
    title: 'Send an item to a kitchen station',
    summary: 'Route a single menu item to the kitchen station that makes it, from the Kitchen tab of the item form.',
    intro: [
      'Sometimes one item is made somewhere other than the rest of its category. Set its station on the item itself, and that setting wins over the category default.',
      'The station is on the Kitchen tab of the item form. Requires Kitchen must be on: only items that need cooking or making go to a station. You can pick more than one station.',
      'Save with Update Item. New orders for the item then show on the station’s tab on the Kitchen Display.',
    ],
    topic: 'kitchen-stock',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['kitchen', 'kds', 'stations', 'items', 'catalog'],
    video: { src: `${VIDEO_BASE}/assign-station-by-item.mp4`, poster: '/academy/posters/assign-station-by-item.jpg', seconds: 51.4 },
    steps: [
      {
        title: 'Find the item',
        detail: 'In Catalog, type its name in the search box. Here: Iced Latte.',
        at: 2.6,
      },
      {
        title: 'Tap Edit on the item',
        detail: 'Edit is in the Actions column on the right.',
        at: 6.8,
      },
      {
        title: 'Open the Kitchen tab',
        detail: 'It is in the list on the left of the form.',
        at: 11,
      },
      {
        title: 'Keep Requires Kitchen on',
        detail: 'Only items that need cooking or making go to a station.',
        at: 15.2,
      },
      {
        title: 'Pick the kitchen station',
        detail: 'Under Assigned Kitchen Stations, tap one. Here: Grill (Academy).',
        at: 19.4,
      },
      {
        title: 'More than one station?',
        detail: 'Hold Ctrl (Cmd on Mac) and tap each station you need.',
        at: 23.6,
      },
      {
        title: 'Tap Update Item to save',
        detail: 'The button is at the bottom right of the form.',
        at: 27.8,
      },
      {
        title: 'Open the item again to check',
        detail: 'Tap Edit on Iced Latte.',
        at: 32,
      },
      {
        title: 'Tap the Kitchen tab',
        detail: 'The saved station is shown here.',
        at: 36.2,
      },
      {
        title: 'Grill (Academy) is selected',
        detail: 'Iced Latte orders now show on the Grill tab of the Kitchen Display.',
        at: 40.4,
      },
    ],
    goodToKnow: [
      {
        title: 'Many items at once?',
        detail: 'To send a whole category to one station, set it on the category instead. See Send a category to a kitchen station.',
      },
    ],
    related: ['assign-station-by-category', 'create-a-kitchen-station', 'use-the-kitchen-display'],
    order: 6,
    updated: '2026-12-08',
  },
  {
    slug: 'add-a-supplier',
    title: 'Add a supplier',
    summary: 'Save who you buy stock from, with contact, email, phone, payment terms and address, ready for your purchases.',
    intro: [
      'Save each supplier once, and they are ready to choose when you record a purchase. Everyone on the team can see who to call and how you pay them.',
      'Only the name is required. The contact person, email and phone help when you order: purchase orders can be emailed to the supplier’s address. Payment terms say when you pay. Net 30 means within 30 days of the invoice.',
      'After you tap Save Supplier, the supplier is in your list, with the contact, payment terms and what you owe them.',
    ],
    topic: 'kitchen-stock',
    roles: ['manager', 'owner'],
    level: 'advanced',
    tags: ['suppliers', 'purchases', 'stock'],
    video: { src: `${VIDEO_BASE}/add-a-supplier.mp4`, poster: '/academy/posters/add-a-supplier.jpg', seconds: 51.4 },
    steps: [
      {
        title: 'Open Suppliers, tap Add Supplier',
        detail: 'Suppliers is in the left menu, under Purchases.',
        at: 2.6,
      },
      {
        title: 'Type the supplier name',
        detail: 'Only the name is required. The rest helps when you order and pay.',
        at: 6.8,
      },
      {
        title: 'Add the contact person',
        detail: 'The person you speak to when you place an order.',
        at: 11,
      },
      {
        title: 'Add the email',
        detail: 'Purchase orders can be emailed to this address.',
        at: 15.2,
      },
      {
        title: 'Add the phone number',
        detail: 'So anyone on the team can call the supplier.',
        at: 19.4,
      },
      {
        title: 'Choose the Payment Terms',
        detail: 'Net 30 means you pay within 30 days of the invoice.',
        at: 23.6,
      },
      {
        title: 'Add the address',
        detail: 'Tax ID and Notes are optional too.',
        at: 27.8,
      },
      {
        title: 'Tap Save Supplier',
        detail: 'The supplier is added to your list.',
        at: 32,
      },
      {
        title: 'Search for the supplier',
        detail: 'Type part of the name in the search box.',
        at: 36.2,
      },
      {
        title: 'The supplier is in your list',
        detail: 'With the contact, payment terms and what you owe them.',
        at: 40.4,
      },
    ],
    goodToKnow: [
      {
        title: 'Optional details',
        detail: 'Tax ID and Notes are optional. Add them when you have them.',
      },
    ],
    related: ['record-a-purchase', 'ai-upload-purchase', 'create-a-requisition'],
    order: 7,
    updated: '2026-12-08',
  },
  {
    slug: 'create-a-requisition',
    title: 'Create a requisition',
    summary: 'Ask for the stock a department such as the kitchen needs, and send the request to a manager for approval.',
    intro: [
      'A requisition is a request for stock from a department, like the kitchen. Instead of a note or a message, the request is recorded in Till, and a manager approves it.',
      'Say which department is asking, add a note, a Required By date or Urgent if it helps, then add each item with the quantity you need. Change the unit next to the quantity if needed.',
      'Submit for Approval sends it to a manager. Save as Draft keeps it to finish later. An approved requisition can be turned into a purchase order.',
    ],
    topic: 'kitchen-stock',
    roles: ['kitchen', 'manager'],
    level: 'advanced',
    tags: ['stock', 'requisition', 'purchases', 'kitchen'],
    video: { src: `${VIDEO_BASE}/create-a-requisition.mp4`, poster: '/academy/posters/create-a-requisition.jpg', seconds: 55.6 },
    steps: [
      {
        title: 'Open Requisitions, tap New Requisition',
        detail: 'A requisition is a request for stock from a department, like the Kitchen.',
        at: 2.6,
      },
      {
        title: 'Tap Department',
        detail: 'Say which department is asking for the stock.',
        at: 6.8,
      },
      {
        title: 'Pick or type the department',
        detail: 'Tap one from the list, or type a name such as Kitchen and tap Use.',
        at: 11,
      },
      {
        title: 'Add a note if it helps',
        detail: 'You can also set a Required By date, or mark it Urgent.',
        at: 15.2,
      },
      {
        title: 'Find the first item',
        detail: 'Type part of its name under Select Items.',
        at: 19.4,
      },
      {
        title: 'Tap the item to add it',
        detail: 'It moves to Items Requested on the right.',
        at: 23.6,
      },
      {
        title: 'Enter the quantity you need',
        detail: 'Here 10 cartons of Fresh Milk. Change the unit next to it if needed.',
        at: 27.8,
      },
      {
        title: 'Add the next item the same way',
        detail: 'Search for it, then tap it in the list.',
        at: 32,
      },
      {
        title: 'Enter its quantity',
        detail: 'Here 60 eggs.',
        at: 36.2,
      },
      {
        title: 'Tap Submit for Approval to send it',
        detail: 'It goes to a manager. Save as Draft keeps it to finish later.',
        at: 40.4,
      },
      {
        title: 'Follow it in the Requisitions list',
        detail: 'Every requisition shows its status: Draft, Submitted, Approved, Converted.',
        at: 44.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Follow its status',
        detail: 'The Requisitions list shows each one as Draft, Submitted, Approved, Rejected or Converted.',
      },
    ],
    related: ['record-a-purchase', 'count-and-adjust-stock', 'add-a-supplier'],
    order: 8,
    updated: '2026-12-08',
  },
  {
    slug: 'ai-upload-purchase',
    title: 'Upload a supplier invoice with AI',
    summary: 'Take a photo or PDF of a supplier invoice and let Till read the supplier, items, quantities and prices for you.',
    intro: [
      'Typing a supplier invoice line by line takes time and invites mistakes. AI Upload reads a photo or PDF of the invoice: the supplier, the items, the quantities and the prices.',
      'Check what it read before you save. The supplier is matched to your supplier list and each line to your catalog. Warnings point out anything unusual, such as a price lower than last time, and you can fix a number that was misread. Totals match means the lines add up to the invoice total.',
      'Tap Confirm & Continue, add the payment type and terms if you know them, then tap Create Purchase Invoice. The purchase is saved as a draft. Process the draft in Purchases to add the stock.',
    ],
    topic: 'kitchen-stock',
    roles: ['manager', 'owner'],
    level: 'advanced',
    tags: ['purchases', 'invoice', 'stock', 'suppliers', 'ai'],
    video: { src: `${VIDEO_BASE}/ai-upload-purchase.mp4`, poster: '/academy/posters/ai-upload-purchase.jpg', seconds: 51.4 },
    steps: [
      {
        title: 'Open Purchases, tap AI Upload',
        detail: 'The app reads a supplier invoice for you, so you do not type it in.',
        at: 2.6,
      },
      {
        title: 'Add the invoice',
        detail: 'Tap the box and pick a photo or PDF. On a phone, tap Take Photo.',
        at: 6.8,
      },
      {
        title: 'Tap Extract Invoice',
        detail: 'The app reads the supplier, items, quantities and prices.',
        at: 11,
      },
      {
        title: 'Check the supplier',
        detail: 'It was read from the invoice and matched to your supplier list.',
        at: 15.2,
      },
      {
        title: 'Check each line',
        detail: 'Each item is matched to your catalog, with quantity, unit and price.',
        at: 19.4,
      },
      {
        title: 'Read any warning',
        detail: 'Here the price is lower than last time. Fix a number if it was misread.',
        at: 23.6,
      },
      {
        title: 'Compare the totals',
        detail: 'Totals match means the lines add up to the total on the invoice.',
        at: 27.8,
      },
      {
        title: 'Tap Confirm & Continue',
        detail: 'It is at the bottom, once every line is matched.',
        at: 32,
      },
      {
        title: 'Add the payment details',
        detail: 'Choose the Payment Type and Payment Terms if you know them.',
        at: 36.2,
      },
      {
        title: 'Tap Create Purchase Invoice to save',
        detail: 'The purchase is saved as a draft for you to check.',
        at: 40.4,
      },
    ],
    goodToKnow: [
      {
        title: 'On a phone',
        detail: 'Tap Take Photo to photograph the invoice straight away.',
      },
    ],
    related: ['record-a-purchase', 'add-a-supplier', 'count-and-adjust-stock'],
    order: 9,
    updated: '2026-12-08',
  },
  {
    slug: 'create-a-sub-recipe',
    title: 'Set up a sub-recipe',
    summary: 'Create a prepared ingredient, such as a sauce or dough, with its own recipe and stock, made in batches.',
    intro: [
      'A sub-recipe is something your kitchen makes from raw ingredients and then uses in dishes: a sauce, a dough, a dressing. It has its own recipe and its own stock, and it is made in batches.',
      'Create it in Catalog as an item with Item Type set to Ingredient, the sub-recipe box ticked, Track Inventory on and a primary unit such as ml or g. After saving, its recipe lives under Menu Engineering > Sub-Recipes: add what goes into one batch and set the yield, which is how much one batch makes.',
      'Produce Batch adds the sub-recipe to stock and takes the raw ingredients out. In other recipes, pick the sub-recipe as an ingredient like any other stock item.',
    ],
    topic: 'kitchen-stock',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['recipes', 'ingredients', 'stock', 'kitchen'],
    video: { src: `${VIDEO_BASE}/create-a-sub-recipe.mp4`, poster: '/academy/posters/create-a-sub-recipe.jpg', seconds: 55.6 },
    steps: [
      {
        title: 'Open Catalog, tap Add Menu Item',
        detail: 'A sub-recipe is a prepared ingredient, like a sauce or a dough.',
        at: 2.6,
      },
      {
        title: 'Type its name',
        detail: 'Use the name your kitchen uses for it.',
        at: 6.8,
      },
      {
        title: 'Set Item Type to Ingredient',
        detail: 'Item Type is in the Pricing box on the right.',
        at: 11,
      },
      {
        title: 'Tick the sub-recipe box',
        detail: 'It then gets its own recipe and stock, and is made in batches.',
        at: 15.2,
      },
      {
        title: 'Turn on Track Inventory',
        detail: 'So the app keeps count of how much you have made.',
        at: 19.4,
      },
      {
        title: 'Choose the Primary Unit',
        detail: 'The unit you stock and use it in, such as ml or g.',
        at: 23.6,
      },
      {
        title: 'Tap Create Item to save it',
        detail: 'After saving, open its Recipe page to say what goes in.',
        at: 27.8,
      },
      {
        title: 'In Sub-Recipes, tap Edit Recipe',
        detail: 'Sub-Recipes is under Menu Engineering. Here is one already set up.',
        at: 32,
      },
      {
        title: 'Add what goes into one batch',
        detail: 'Tap Add Ingredient for each one and enter its quantity.',
        at: 36.2,
      },
      {
        title: 'Set the yield',
        detail: 'How much one batch makes. Here one batch makes 500 ml.',
        at: 40.4,
      },
      {
        title: 'Produce Batch adds it to stock',
        detail: 'Making a batch takes the raw ingredients out of stock.',
        at: 44.6,
      },
    ],
    goodToKnow: [
      {
        title: 'Use it in a dish',
        detail: 'Add the sub-recipe to a menu item’s recipe like any other ingredient. In the ingredient list it is marked with a bowl.',
      },
    ],
    related: ['map-a-recipe', 'count-and-adjust-stock', 'record-a-purchase'],
    order: 10,
    updated: '2026-12-08',
  },
  {
    slug: 'map-a-recipe',
    title: 'Add a recipe to an item',
    summary: 'List the ingredients in a menu item, so each sale takes them out of stock and Till shows the food cost and margin.',
    intro: [
      'Without a recipe, nothing leaves stock when an item sells. Add one, and every sale takes its ingredients out of stock, so your stock counts and food cost follow what you actually sell.',
      'Open the item in Catalog, go to its Recipe page and use the Full Editor. Add one line for each ingredient with how much one item uses. A sub-recipe, marked with a bowl, can be an ingredient too. Set the yield: how much the recipe makes, which for one drink is 1 portion.',
      'While you build it, the editor shows the food cost of one portion and the margin on the selling price. Tap Save Recipe to finish.',
    ],
    topic: 'kitchen-stock',
    roles: ['owner', 'manager'],
    level: 'advanced',
    tags: ['recipes', 'ingredients', 'stock', 'costs', 'catalog'],
    video: { src: `${VIDEO_BASE}/map-a-recipe.mp4`, poster: '/academy/posters/map-a-recipe.jpg', seconds: 59.8 },
    steps: [
      {
        title: 'Find the menu item',
        detail: 'In Catalog, type its name in the search box. Here: Iced Latte.',
        at: 2.6,
      },
      {
        title: 'Tap Edit on the item',
        detail: 'Edit is in the Actions column on the right.',
        at: 6.8,
      },
      {
        title: 'Open the Recipe page',
        detail: 'It is in the list on the left of the edit form.',
        at: 11,
      },
      {
        title: 'Tap Full Editor',
        detail: 'With no recipe, nothing leaves stock when this item sells.',
        at: 15.2,
      },
      {
        title: 'Tap Add Ingredient',
        detail: 'Add one line for each ingredient that goes into the item.',
        at: 19.4,
      },
      {
        title: 'Tap Select ingredient',
        detail: 'A list of your stock items opens.',
        at: 23.6,
      },
      {
        title: 'Search and tap the ingredient',
        detail: 'Type part of the name, then tap it. Here: Fresh Milk.',
        at: 27.8,
      },
      {
        title: 'Enter how much one item uses',
        detail: 'Here 0.2 liter of milk, which is 200 ml. The unit is in the next box.',
        at: 32,
      },
      {
        title: 'Add the other ingredients',
        detail: 'A sub-recipe, marked with a bowl, can be an ingredient too.',
        at: 36.2,
      },
      {
        title: 'Check the yield',
        detail: 'How much the recipe makes. For one drink: 1 portion.',
        at: 40.4,
      },
      {
        title: 'See the cost and profit',
        detail: 'The food cost of one portion, and the margin on the selling price.',
        at: 44.6,
      },
      {
        title: 'Tap Save Recipe to finish',
        detail: 'From then on, each one sold takes these ingredients from stock.',
        at: 48.8,
      },
    ],
    goodToKnow: [
      {
        title: 'Mind the unit',
        detail: 'The unit sits next to the quantity. Here milk is entered as 0.2 liter, which is 200 ml.',
      },
    ],
    related: ['create-a-sub-recipe', 'count-and-adjust-stock', 'record-a-purchase'],
    order: 11,
    updated: '2026-12-08',
  },
]
