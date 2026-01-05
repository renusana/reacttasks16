// Task 9 - Multiple reducer 

import { combineReducers } from "redux";
import counterReducer from "./counterReducer.jsx";
import authReducer from "./authReducer.jsx";
import messageReducer from "./messageReducer.jsx";

const rootReducer = combineReducers({
    counter: counterReducer,
    auth: authReducer,
    message: messageReducer,
});

export default rootReducer;
