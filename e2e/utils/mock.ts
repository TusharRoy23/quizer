import { Page } from "@playwright/test";

const mockResponse = (status: number, ResponseBody: any) => {
    return {
        status,
        contentType: 'application/json',
        body: JSON.stringify({
            data: ResponseBody,
            status,
            message: 'success'
        })
    }
}

export const mockAuthResponse = async (page: Page) => {
    // Mock the auth check endpoint your Header calls
    await page.route('*/**/user/auth/check', async (route) => {
        await route.fulfill(mockResponse(200, {
            authenticated: true,
            user: {
                name: 'Tushar Chowdhury',
                email: 'tusharroy.zit@gmail.com',
                oral_quiz_restriction_count: 0,
                quiz_restriction_count: 10,
                uuid: "b7305111-df92-4181-9086-02d7156b2a0d"
            },
            expiredAt: Date.now() + 3600000,
        }))
    });
}

export const mockQuizParticipationResponse = async (page: Page, isParticipated: boolean) => {
    await page.route('*/**/question/participated/', async (route) => {
        await route.fulfill(mockResponse(200, isParticipated));
    });
}

export const mockOnGoingQuizResponse = async (page: Page, responseData: any) => {
    await page.route('*/**/question/ongoing/quiz/', async (route) => {
        await route.fulfill(mockResponse(200, { data: responseData }));
    })
}