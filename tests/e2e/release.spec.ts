import {test,expect} from '../../fixtures/test-fixtures';
import {blockingCases} from '../../test-data/release-cases';
test('@smoke critical workflow: evidence gates and human review',async({dashboard:d,page})=>{
  await d.create('Synthetic release');await expect(d.approve).toBeDisabled();await d.passAll();await expect(d.decision).toHaveText('No human decision recorded');await d.record('GO','Portfolio reviewer');await d.setCheck('security','fail');await expect(d.gate).toHaveText('NO-GO');await expect(d.approve).toBeDisabled();await expect(d.decision).toHaveText('No human decision recorded');await expect(page.locator('#history')).toContainText('prior decision invalidated');
});
for(const c of blockingCases)test(`blocks approval: ${c.check} ${c.status}`,async({dashboard:d})=>{await d.create('Risk case');await d.passAll();await d.setCheck(c.check,c.status);await expect(d.gate).toHaveText('NO-GO');await expect(d.approve).toBeDisabled();});
test('human can record NO-GO even if all simulated checks pass',async({dashboard:d})=>{await d.create('Reviewer risk');await d.passAll();await d.record('NO-GO','Risk reviewer');await expect(d.approve).toBeEnabled();});
test('new release starts isolated from previous evidence',async({dashboard:d,page})=>{await d.create('First release');await d.passAll();await d.record('GO','Reviewer');await d.create('Second release');await expect(d.decision).toHaveText('No human decision recorded');await expect(page.getByLabel('security',{exact:true})).toHaveValue('pending');});
test('keyboard can navigate to create control',async({page})=>{await page.goto('/');await page.getByLabel('Release name').focus();await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Create release'})).toBeFocused();});
