// Task 7 & 8 - Access store data and dispatch actions

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../actions/counterActions";


const Counter = () => {
    const count = useSelector(state => state.counter.count);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={() => dispatch(increment())} style={{ backgroundColor: "green", color: "white" }}>+</button>{" "}
            <button onClick={() => dispatch(decrement())} style={{ backgroundColor: "green", color: "white" }}>-</button>
        </div>

    )
};

export default Counter;
