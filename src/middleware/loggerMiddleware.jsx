// Task 12 Logger middleware

const logger = store => next => action => {
    console.log("Action:", action);
    console.log("State Before:", store.getState());

    const result = next(action);

    console.log("State After:", store.getState());

    return result;
};

export default logger;
