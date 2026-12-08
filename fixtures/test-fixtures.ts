import {test as base} from '@playwright/test';
import {ReleaseDashboardPage} from '../pages/ReleaseDashboardPage';
export const test = base.extend<{dashboard:ReleaseDashboardPage}>({dashboard:async({page},use)=>{const dashboard=new ReleaseDashboardPage(page);await dashboard.open();await use(dashboard);}});
export {expect} from '@playwright/test';
