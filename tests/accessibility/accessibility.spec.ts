import {test,expect} from '../../fixtures/test-fixtures';
import AxeBuilder from '@axe-core/playwright';
test('release board automated accessibility checks',async({dashboard,page})=>{await dashboard.create('Accessibility review');await expect(page.locator('#board')).toBeVisible();const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(results.violations,JSON.stringify(results.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);});
