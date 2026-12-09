import type { GuideTranslations } from '../../i18n'
import { gettingStartedAr } from './getting-started'
import { ordersAr } from './orders'
import { paymentsAr } from './payments'
import { tablesAr } from './tables'
import { orderManagementAr } from './order-management'
import { menuAr } from './menu'
import { customersAr } from './customers'
import { setupAr } from './setup'
import { settingsAr } from './settings'
import { kitchenStockAr } from './kitchen-stock'
import { reportsAr } from './reports'

/** Every Arabic guide translation, by slug. A slug missing here falls back to English. */
export const guidesAr: GuideTranslations = {
  ...gettingStartedAr,
  ...ordersAr,
  ...paymentsAr,
  ...tablesAr,
  ...orderManagementAr,
  ...menuAr,
  ...customersAr,
  ...setupAr,
  ...settingsAr,
  ...kitchenStockAr,
  ...reportsAr,
}
