import '@testing-library/jest-dom';

jest.mock("redux-persist/lib/storage", () => ({
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
}));

jest.mock("@tanstack/react-query", () => ({
    ...jest.requireActual("@tanstack/react-query"),
    useQuery: jest.fn().mockReturnValue({
        data: null,
        isLoading: false,
        isError: false,
        error: null,
    }),
    useInfiniteQuery: jest.fn().mockReturnValue({
        data: null,
        isLoading: false,
        isError: false,
        isFetchingNextPage: false,
        fetchNextPage: jest.fn(),
        hasNextPage: false,
        error: null,
    }),
}));