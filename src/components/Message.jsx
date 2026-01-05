// Task 13- message components

import { useDispatch, useSelector } from "react-redux";
import { setMessage } from "../actions/messageActions";

const Message = () => {
    const message = useSelector(state => state.message.text);
    const dispatch = useDispatch();

    return (
        <div>
            <h3>{message}</h3>
            <button onClick={() => dispatch(setMessage("Hello Redux!"))} style={{ backgroundColor: "goldenrod", color: "black" }}>
                Change Message
            </button>
        </div>
    );
};

export default Message;
