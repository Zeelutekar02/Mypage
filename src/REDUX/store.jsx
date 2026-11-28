
import { configureStore } from "@reduxjs/toolkit";
import ReduxSlice from "./Slice";
import studentReducer from "./FormikSlice";

export default configureStore({
  reducer: {
    counter: ReduxSlice,
    student: studentReducer
  }
});
