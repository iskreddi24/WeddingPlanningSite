import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deposit, withdraw } from "./bankSlice";
import { Provider } from "react-redux";
import store from "./store";

function BankApp() {
    const balance = useSelector((state) => state.bank.balance);
    const dispatch = useDispatch();
    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>🏦 Bank Balance: ₹{balance}</h2>
            <button onClick={() => dispatch(deposit(100))}>Deposit ₹100</button>
            <button
                onClick={() => dispatch(withdraw(50))}
                style={{ marginLeft: "10px" }}
            >
                Withdraw ₹50
            </button>
        </div>
    );
}

export default function Bank() {
    return (
        <Provider store={store}>
            <BankApp />
        </Provider>
    );
}
