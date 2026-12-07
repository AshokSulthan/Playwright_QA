import { expect, type Page } from '@playwright/test';
export const checks = ['critical-workflow','integration','security','accessibility'] as const;
export type Check = typeof checks[number];
export type Status = 'pending'|'pass'|'fail';
export class ReleaseDashboardPage {
  constructor(readonly page: Page) {}
  get gate(){return this.page.locator('#gate');}
  get decision(){return this.page.locator('#decision');}
  get approve(){return this.page.getByRole('button',{name:'Approve GO'});}
  async open(){await this.page.goto('/');await expect(this.page.getByRole('heading',{name:'Release readiness command center'})).toBeVisible();}
  async create(name:string){await this.page.getByLabel('Release name').fill(name);await this.page.getByRole('button',{name:'Create release'}).click();await expect(this.page.getByRole('heading',{name,exact:true})).toBeVisible();await expect(this.gate).toHaveText('NO-GO');}
  async setCheck(name:Check,status:Status){const select=this.page.getByLabel(name,{exact:true});if(await select.inputValue()===status)return;const updated=this.page.waitForResponse(r=>r.request().method()==='PATCH'&&r.url().endsWith('/'+name)&&r.ok());await select.selectOption(status);await updated;await expect(select).toHaveValue(status);await expect(select).toBeEnabled();}
  async passAll(){for(const name of checks)await this.setCheck(name,'pass');await expect(this.gate).toHaveText('READY FOR REVIEW');}
  async record(decision:'GO'|'NO-GO',reviewer:string){await this.page.getByLabel('Reviewer (demo)').fill(reviewer);await this.page.getByRole('button',{name:decision==='GO'?'Approve GO':'Record NO-GO',exact:true}).click();await expect(this.decision).toHaveText(`${decision} — ${reviewer}`);}
}
