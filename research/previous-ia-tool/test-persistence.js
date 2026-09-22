import playwright from 'playwright';

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage();
  
  // Navigate to the app
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  console.log('✓ App loaded');
  
  // Wait for canvas to load
  await page.waitForSelector('[class*="ia-canvas"]');
  console.log('✓ Canvas loaded');
  
  // Get initial positions of a node
  const firstNode = await page.locator('[class*="react-flow__node"]').first();
  const boundingBox = await firstNode.boundingBox();
  console.log('✓ Initial position:', JSON.stringify(boundingBox));
  
  // Drag the node
  if (boundingBox) {
    await page.mouse.move(boundingBox.x + boundingBox.width / 2, boundingBox.y + boundingBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(boundingBox.x + 100, boundingBox.y + 100, { steps: 10 });
    await page.mouse.up();
    console.log('✓ Dragged node by 100px in both directions');
  }
  
  // Check localStorage
  const stored = await page.evaluate(() => localStorage.getItem('ia-node-positions'));
  console.log('✓ Stored positions:', stored ? 'YES' : 'NO');
  
  // Refresh the page
  await page.reload({ waitUntil: 'networkidle' });
  console.log('✓ Page refreshed');
  
  // Get position after reload
  await page.waitForSelector('[class*="react-flow__node"]');
  const nodeAfterReload = await page.locator('[class*="react-flow__node"]').first();
  const boundingBoxAfter = await nodeAfterReload.boundingBox();
  console.log('✓ Position after reload:', JSON.stringify(boundingBoxAfter));
  
  if (boundingBox && boundingBoxAfter) {
    const deltaX = Math.abs(boundingBoxAfter.x - (boundingBox.x + 100));
    const deltaY = Math.abs(boundingBoxAfter.y - (boundingBox.y + 100));
    console.log(`✓ Position difference: ${deltaX}px X, ${deltaY}px Y`);
    if (deltaX < 20 && deltaY < 20) {
      console.log('✓✓✓ SUCCESS: Position was persisted!');
    } else {
      console.log('✗✗✗ FAILURE: Position was not preserved');
    }
  }
  
  await browser.close();
})();
