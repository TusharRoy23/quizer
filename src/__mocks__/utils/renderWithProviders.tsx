import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import stepsSlice from "@/store/reducers/stepSlice";
import authSlice from "@/store/reducers/authSlice";
import searchSlice from "@/store/reducers/searchSlice";
import tabSlice from "@/store/reducers/tabSlice";
import verbalStepsSlice from "@/store/reducers/verbalStepSlice";
import quizSlice from "@/store/reducers/quizSlice";

const createTestQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
                gcTime: 0,
            },
        },
    });

const rootReducer = combineReducers({
    steps: stepsSlice,
    auth: authSlice,
    search: searchSlice,
    verbalTab: tabSlice,
    verbalSteps: verbalStepsSlice,
    quizRequest: quizSlice,
});
type TestRootState = ReturnType<typeof rootReducer>;

const renderWithProviders = (ui: React.ReactElement, preloadedState?: Partial<TestRootState>) => {
    const testQueryClient = createTestQueryClient();
    const testStore = configureStore({
        reducer: rootReducer,
        preloadedState,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({ serializableCheck: false }),
    });

    return render(
        <Provider store={testStore}>
            <QueryClientProvider client={testQueryClient}>
                {ui}
            </QueryClientProvider>
        </Provider>
    );
};

export default renderWithProviders;