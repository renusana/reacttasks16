// day 21 Task - 1 (Intro to redux)

// Redux is a state management library that stores the application state in a single global store.
// It helps manage complex state logic, enables predictable updates using actions and reducers, and makes debugging easier with tools like Redux DevTools.

// Task 3 - Create redux store
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "../reducers/rootReducer";
import logger from "../middleware/loggerMiddleware";

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
  devTools: true,
});

export default store;
