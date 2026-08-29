import {test,expect} from '@playwright/test'; import AxeBuilder from '@axe-core/playwright';
test('homepage renders',async({page})=>{await page.goto('/');await expect(page).toHaveTitle(/OpenTemplate Hub/i);await expect(page.getByRole('link',{name:/Explore the library/i})).toBeVisible()});
test('core pages',async({page})=>{for(const p of ['/templates','/collections','/tools','/docs']){const r=await page.goto(p);expect(r?.ok()).toBeTruthy()}});
test('accessibility',async({page})=>{await page.goto('/');const r=await new AxeBuilder({page}).analyze();expect(r.violations.filter(v=>v.impact==='serious'||v.impact==='critical')).toEqual([])});
