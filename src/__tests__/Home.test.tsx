import { screen } from "@testing-library/react";
import Home from "@/app/page";
import renderWithProviders from "../__mocks__/utils/renderWithProviders";
import { useQuery } from "@tanstack/react-query";

const mockUseQuery = useQuery as jest.Mock;

describe("Home", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it("Should render the Home component", () => {
        renderWithProviders(<Home />);
        const para = screen.getByRole("heading", { name: "Welcome to Quizer! 🎓" });
        expect(para).toBeInTheDocument();
    });

    it("Should render ongoing quiz message", () => {
        mockUseQuery.mockReturnValue({
            data: { uuid: "test-123", is_oral: false },
            isLoading: false,
            isError: false,
        });

        renderWithProviders(<Home />, {
            auth: { isAuthenticated: true, isLoading: false, user: undefined },
        });

        const text = screen.getByText(/You have an ongoing quiz/i);
        expect(text).toBeInTheDocument();
    });

    it("Should render error message", () => {
        mockUseQuery.mockReturnValue({
            data: null,
            isLoading: false,
            isError: true,
        });

        renderWithProviders(<Home />, {
            auth: { isAuthenticated: true, isLoading: false, user: undefined },
        });

        const error = screen.getByText(/Unable to check for ongoing quizzes/i);
        expect(error).toBeInTheDocument();
    });
});