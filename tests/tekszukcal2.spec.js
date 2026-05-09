/*
* File: tekszukcal2.spec.js
* Author: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft I N
* Date: 2026-05-09
* Github: https://github.com/BenedekSzasz/
* Licenc: MIT
*/

import { test, expect } from '@playwright/test';

const url = 'https://szit.hu/m/tekszukcal2/'

test('A címsor Kalória', async ({ page }) => {
    await page.goto(url)
    await expect(page).toHaveTitle(/Kalória/)
})