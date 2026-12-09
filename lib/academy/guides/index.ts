import type { AcademyGuide } from '../types'
import { gettingStartedGuides } from './getting-started'
import { ordersGuides } from './orders'
import { paymentsGuides } from './payments'
import { tablesGuides } from './tables'
import { orderManagementGuides } from './order-management'
import { menuGuides } from './menu'
import { customersGuides } from './customers'
import { setupGuides } from './setup'
import { settingsGuides } from './settings'
import { kitchenStockGuides } from './kitchen-stock'
import { reportsGuides } from './reports'

/** All guides, ordered by topic (as in topics.ts) and then by `order`. */
export const guides: AcademyGuide[] = [
  ...gettingStartedGuides,
  ...ordersGuides,
  ...paymentsGuides,
  ...tablesGuides,
  ...orderManagementGuides,
  ...menuGuides,
  ...customersGuides,
  ...setupGuides,
  ...settingsGuides,
  ...kitchenStockGuides,
  ...reportsGuides,
]
