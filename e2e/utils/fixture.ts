import { test as base, Page } from '@playwright/test';
import { mockAuthResponse, mockOnGoingQuizResponse, mockQuizParticipationResponse } from './mock';

export const authenticatedTest = base.extend<{ forEachTest: void }>({
   forEachTest: [
      async ({ page }: { page: Page }, use) => {
         await mockAuthResponse(page);
         await mockOnGoingQuizResponse(page, null);
         await mockQuizParticipationResponse(page, true);
         await page.goto('/');
         await use();
      },
      { auto: true },
   ],
});
