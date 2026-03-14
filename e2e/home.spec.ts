import { test, expect, Page } from '@playwright/test';
import { authenticatedTest } from './utils/fixture';

test.describe("Unauthenticated Home Page", () => {
    test("Has header", async ({ page }) => {
        await page.goto("/");
        const header = page.getByRole("heading", { name: /welcome to quizer/i });
        await expect(header).toBeVisible();
    });

    test("Google sign in button is visible when not authenticated", async ({ page }) => {
        await page.goto("/");
        const signInButton = page.getByRole("button", { name: /sign in with google/i });
        await expect(signInButton).toBeVisible();
    });

    // test("Takes user to Google auth on sign in", async ({ page }) => {
    //     await page.goto("/");
    //     const signInButton = page.getByRole("button", { name: /sign in with google/i });
    //     await signInButton.click();
    //     await expect(page).toHaveURL(/accounts\.google\.com/);
    // });
});

// test("debug - previous quizzes", async ({ page }: { page: Page }) => {
//     // Log all network requests
//     page.on('request', request => {
//         console.log('REQUEST:', request.method(), request.url());
//     });
//     page.on('response', async response => {
//         console.log('RESPONSE:', response.status(), response.url());
//     });
//     page.on('console', msg => console.log('BROWSER LOG:', msg.text()));

//     await mockAuthResponse(page);
//     await mockOnGoingQuizResponse(page);
//     await mockQuizParticipationResponse(page);

//     await page.goto("/");
//     await page.waitForTimeout(5000);

//     await page.screenshot({ path: 'debug-previous-quizzes.png' });
// });
test.describe("Authenticated Home Page", () => {
    authenticatedTest("Sign in button should be gone", async ({ page }: { page: Page }) => {
        const signInButton = page.getByRole("button", { name: /sign in with google/i });
        await expect(signInButton).toBeHidden();
    });

    authenticatedTest("Authenticated content should appear", async ({ page }: { page: Page }) => {
        const paragraph = page.getByText(/Sharpen your skills with AI-powered quizzes/i);
        await expect(paragraph).toBeVisible();
    });

    authenticatedTest("My Account dropdown should be visible", async ({ page }: { page: Page }) => {
        const accountButton = page.getByRole("button", { name: /my account/i });
        await expect(accountButton).toBeVisible();
    });

    authenticatedTest("AI Quiz button should be visible", async ({ page }: { page: Page }) => {
        const AIQuizzesButton = page.getByText(/AI Quiz Agent/i);
        await expect(AIQuizzesButton).toBeVisible({ timeout: 5000 });
    });

    authenticatedTest("Previous Quizzes button should be visible", async ({ page }: { page: Page }) => {
        const previousQuizzesButton = page.getByText(/Previous Quizzes/i);
        await expect(previousQuizzesButton).toBeVisible({ timeout: 5000 });
    });
});