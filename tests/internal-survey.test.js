const { test, expect } = require('@playwright/test');

test.setTimeout(500000);
test('Visit PlayVerto internal test survey', async ({ page }) => {
  await page.goto('https://client.playverto.com/play-verto/internal-test');
  await expect(page).toHaveTitle(/internal test/i);

  const cookiesButton = page.locator('button.p-cookiesbutton.accept-all');
  if (await cookiesButton.isVisible()) {
    await cookiesButton.click();
    await expect(cookiesButton).toBeHidden();
  }

  //1st 'question' - Click on the button
  await page.click('button.p-button.next');
  await page.waitForTimeout(2000);

  //2nd 'question' - Click on the button
  await page.click('button.p-button.next');
  await page.waitForTimeout(2000);

  //3rd 'question' - 1 Slider question
  await page.waitForSelector('.p-sliderhandle');
  await page.waitForSelector('.p-slideroption');
  const targetIndex = 2;
  const targetOption = `.p-slideroption:nth-of-type(${targetIndex + 1})`;
  await page.dragAndDrop('.p-sliderhandle', targetOption);
  await page.waitForTimeout(1000);
  await page.click('button.p-button.next');
  await page.waitForTimeout(2000);


  //4th 'question' - 2 Slider question
  await page.click('button.p-button.next');
  await page.waitForTimeout(2000);

  //5th 'question' - SELECT TWO options
  await page.waitForSelector('.p-ordercardcontainer');
  const multiSelectOptions = await page.locator('.p-ordercardcontainer');
  await multiSelectOptions.nth(0).click();
  await multiSelectOptions.nth(1).click();
  await page.click('button.p-button.next');
  await page.waitForTimeout(2000);

  //6th Swipe card question
  const sides = ['left', 'middle', 'right', 'left', 'middle', 'right', 'left', 'middle', 'right'];
  let index = 0;

  while (true) {
    const activeCard = page.locator('.p-swipecard.active, .p-swipecard[class*="active"]').first();

    try {
      await expect(activeCard).toBeVisible({ timeout: 5000 });
    } catch (error) {
      console.log('✅ No more active cards visible, ending swipe loop.');
      break; // End loop if no more cards appear
    }

    const side = sides[index % sides.length]; // fallback to avoid out-of-range
    const button = activeCard.locator(`a.p-swipebutton.w-inline-block.${side}`);

    await expect(button).toBeVisible({ timeout: 5000 });
    await button.click();
    await page.waitForTimeout(1000);
    index++;
  }
  await page.click('button.p-button.next');

// 7th 'question' - Drag the liquid (ice cream) question
const levelRect = await page.waitForSelector('g.levels rect[index="2"]');
await levelRect.click({ force: true });
await page.click('button.p-button.next');

// 8th 'question' - Static question
await page.click('button.p-button.next');


// 9th 'question' - Drag the slider question
await page.waitForSelector('.p-sliderhandle');
await page.waitForSelector('.p-slideroption');
const targetIndex2 = 4; 
const targetOption2 = `.p-slideroption:nth-of-type(${targetIndex2 + 1})`;
await page.dragAndDrop('.p-sliderhandle', targetOption2);
await page.waitForTimeout(1000);
await page.click('button.p-button.next');
await page.waitForTimeout(2000);


// 10th 'question' Next
await page.click('button.p-button.next');

// 11th 'question' - Next
await page.click('button.p-button.next');

// 12th 'question' - Next
await page.click('button.p-button.next');

//13th 'question' - Tap on a star
await page.waitForSelector('.p-rangeicon');
await page.locator('.p-rangeicon').nth(3).click();
await page.waitForTimeout(1000);
await page.click('button.p-button.next');
await page.waitForTimeout(2000);

// 14th 'question' - Next
await page.click('button.p-button.next');

// 15th 'question' - Swipe card question 2
const sidesi = ['left', 'middle', 'right', 'left', 'middle', 'right', 'left', 'middle', 'right'];
  let indexi = 0;

  while (true) {
    const activeCard = page.locator('.p-swipecard.active, .p-swipecard[class*="active"]').first();
    try {
      await expect(activeCard).toBeVisible({ timeout: 5000 });
    } catch (error) {
      console.log('✅ No more active cards visible, ending swipe loop.');
      break; // End loop if no more cards appear
    }
    const side = sidesi[indexi % sidesi.length]; // fallback to avoid out-of-range
    const button = activeCard.locator(`a.p-swipebutton.w-inline-block.${side}`);
    await expect(button).toBeVisible({ timeout: 5000 });
    await button.click();
    await page.waitForTimeout(1000);
    index++;
  }
  // 16th 'question' - Next button
  await page.click('button.p-button.next');

  
// Optional: pause for inspection
await page.waitForTimeout(1000);
await page.pause();
});