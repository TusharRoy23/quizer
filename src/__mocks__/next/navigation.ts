export const mockPush = jest.fn();
export const mockReplace = jest.fn();
export const mockRefresh = jest.fn();

export const useRouter = jest.fn(() => ({
    push: mockPush,
    replace: mockReplace,
    refresh: mockRefresh,
    back: jest.fn(),
    forward: jest.fn(),
    prefetch: jest.fn(),
    pathname: "/",
}));

export const usePathname = jest.fn().mockReturnValue("/");
export const useSearchParams = jest.fn().mockReturnValue(new URLSearchParams());
export const useParams = jest.fn().mockReturnValue({});