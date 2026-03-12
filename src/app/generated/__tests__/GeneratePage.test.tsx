import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import renderWithProviders from "@/__mocks__/utils/renderWithProviders";
import GeneratedPage from "../page";
import { PaginatedResponse, QuizResult } from "@/utils/types";
import { useInfiniteQuery } from "@tanstack/react-query";
import { quizer_list } from "@/__mocks__/fixtures/quizer-list";
import { mockPush } from "@/__mocks__/next/navigation";

const mockQuizPaginatedResponse: PaginatedResponse<QuizResult> = {
    data: [...quizer_list],
    meta: {
        hasNextPage: false,
        hasPreviousPage: false,
        page: 1,
        limit: 10,
        totalItems: quizer_list.length,
        totalPages: 1,
    },
};

const mockUseInfiniteQuery = useInfiniteQuery as jest.Mock;

describe("GeneratePage", () => {
    beforeEach(() => {
        mockUseInfiniteQuery.mockReturnValue({
            data: { pages: [mockQuizPaginatedResponse] },
            isLoading: false,
            isError: false,
            isFetchingNextPage: false,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            error: null,
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("Should render loading skeleton", () => {
        mockUseInfiniteQuery.mockReturnValue({
            data: { pages: [{ data: [], meta: { hasNextPage: false, page: 1 } }] },
            isLoading: true,
            isError: false,
            isFetchingNextPage: false,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            error: null,
        });

        renderWithProviders(<GeneratedPage />);

        // Skeleton elements are rendered via animate-pulse
        const skeletons = document.querySelectorAll(".animate-pulse");
        expect(skeletons.length).toBeGreaterThan(0);
    });

    it("Should render quiz history with cards", () => {

        renderWithProviders(<GeneratedPage />);

        const heading = screen.getByRole("heading", { name: /Quiz History/i });
        expect(heading).toBeInTheDocument();
    });

    it("Should render Review Quiz buttons for each log", () => {
        renderWithProviders(<GeneratedPage />);

        const desktopContainer = screen.getByTestId("desktop-card-grid");
        const mobileContainer = screen.getByTestId("mobile-card-grid");

        const desktopBtns = within(desktopContainer).getAllByRole("button", { name: /Review Quiz/i });
        const mobileBtns = within(mobileContainer).getAllByRole("button", { name: /Review Quiz/i });

        expect(desktopBtns.length).toBeGreaterThan(0);
        expect(mobileBtns.length).toBeGreaterThan(0);
    });

    it("Should navigate to correct URL when Review Quiz is clicked", async () => {
        renderWithProviders(<GeneratedPage />);

        // Click the first "Review Quiz" button
        const reviewBtns = screen.getAllByText(/Review Quiz/i);
        await fireEvent.click(reviewBtns[0]);

        await waitFor(() => {
            expect(mockPush).toHaveBeenCalledWith(
                `/generated/questions/${mockQuizPaginatedResponse.data[0].uuid}?page=1`
            );
        });
    });

    it("Should render empty state when no quizzes", () => {
        mockUseInfiniteQuery.mockReturnValue({
            data: { pages: [{ data: [], meta: { hasNextPage: false, page: 1 } }] },
            isLoading: false,
            isError: false,
            isFetchingNextPage: false,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            error: null,
        });

        renderWithProviders(<GeneratedPage />);

        const emptyText = screen.getByText(/No Quizzes Yet/i);
        expect(emptyText).toBeInTheDocument();

        const paraTxt = screen.getByText(/to see your history here/i);
        expect(paraTxt).toBeInTheDocument();

        const button = screen.getByRole("button", { name: "Start Your First Quiz" });
        expect(button).toBeInTheDocument();
    });

    it("Should render error state", () => {
        mockUseInfiniteQuery.mockReturnValue({
            data: null,
            isLoading: false,
            isError: true,
            error: { message: "Something went wrong" },
            isFetchingNextPage: false,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
        });

        renderWithProviders(<GeneratedPage />);

        const error = screen.getByText(/Something went wrong/i);
        expect(error).toBeInTheDocument();
    });
});