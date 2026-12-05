import { test, expect } from '../../fixtures/heroku.fixture';

test('verify nested frames content', async ({ framePage }) => {
    await framePage.open();
    await expect(framePage.leftFrameBody).toHaveText('LEFT');
    await expect(framePage.middleFrameBody).toHaveText('MIDDLE');
    await expect(framePage.rightFrameBody).toHaveText('RIGHT');
    await expect(framePage.bottomFrameBody).toHaveText('BOTTOM');
});
