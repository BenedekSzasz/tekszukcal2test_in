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

test('a h1 elem tartalmazza: Napi kalória szükséglet', async ({ page }) => {
    await page.goto(url)
    const text = page.locator('h1')
    await expect(text).toContainText('Napi kalória szükséglet')
})

test('a p elem tartalmazza: Napi kalória szükséglet számítása a Katch-McArdle képlet alapján.', async ({ page }) => {
    await page.goto(url)
    const text = page.locator('p')
    await expect(text).toContainText('Napi kalória szükséglet számítása a Katch-McArdle képlet alapján.')
})

test('input 30, 85 output: 1655.2', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('30')
    await page.locator('#weight').fill('85')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('1655.2')
})

test('input 25, 82 output: 1698.4000000000003', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('25')
    await page.locator('#weight').fill('82')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('1698.4000000000003')
})

test('input 23, 72 output: 1567.5040000000001', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('23')
    await page.locator('#weight').fill('72')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('1567.5040000000001')
})

test('input 31, 97 output: 1815.688', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('31')
    await page.locator('#weight').fill('97')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('1815.688')
})

test('input 27, 89 output: 1773.352', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('27')
    await page.locator('#weight').fill('89')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('1773.352')
})

test('input 0, 89 output: 2292.4', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('0')
    await page.locator('#weight').fill('89')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('2292.4')
})

test('input 0, 0 output: 370', async ({ page}) => {
    await page.goto(url)
    await page.locator('#bodyfat').fill('0')
    await page.locator('#weight').fill('0')
    await page.locator('#calculateButton').click()
    const result = page.locator('#result')
    await expect(result).toHaveValue('370')
})