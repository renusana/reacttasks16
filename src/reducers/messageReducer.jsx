// Task 10 - initial state from props
// Task 11 - redux dev tools - its enable the store.jsx 

const messageReducer = (state = { text: "Hello World" }, action) => {
    switch (action.type) {
        case "SET_MESSAGE":
            return { text: action.payload };

        default:
            return state;
    }
};

export default messageReducer;
