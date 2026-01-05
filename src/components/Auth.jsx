// components of auth

import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../actions/authActions";

const Auth = () => {
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Auth Status: {isLoggedIn ? "Logged In" : "Logged Out"}</h2>

            {isLoggedIn ? (
                <button onClick={() => dispatch(logout())} style={{ backgroundColor: "orange", color: "black" }}>Logout</button>
            ) : (
                <button onClick={() => dispatch(login())} style={{ backgroundColor: "orange", color: "white" }}>Login</button>
            )}
        </div>
    );
};

export default Auth;
