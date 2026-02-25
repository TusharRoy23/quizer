import { QuizRequest } from "@/utils/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: QuizRequest = {
    department: "",
    topics: [],
    difficulty: undefined,
    question_count: undefined,
    timer: undefined,
    assessment_type: undefined,
}

export const quizSlice = createSlice({
    name: "quiz",
    initialState,
    reducers: {
        setQuizRequest(state, action: PayloadAction<QuizRequest>) {
            state.department = action.payload.department;
            state.topics = action.payload.topics;
            state.difficulty = action.payload.difficulty;
            state.question_count = action.payload.question_count;
            state.timer = action.payload.timer;
            state.assessment_type = action.payload.assessment_type;
        }
    }
});

export const { setQuizRequest } = quizSlice.actions;
export default quizSlice.reducer;