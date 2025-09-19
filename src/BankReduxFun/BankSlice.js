import { createSlice, configureStore } from "@reduxjs/toolkit";

const bankSlice = createSlice({
    name: "bank",
    initialState: {
        accounts: []
    },
    reducers: {
        createAccount: (state, action) => {
            const [id, name, balance] = action.payload;
            state.accounts.push({ id, name, balance });
        },
        getAccountDetails: (state, action) => {
            const id = action.payload;
            return state.accounts.find(acc => acc.id === id);
        },
        deposit: (state, action) => {
            const { id, amount } = action.payload;
            const acc = state.accounts.find(acc => acc.id === id);
            if (acc) {
                acc.balance += amount;
            }
        },
        withdraw: (state, action) => {
            const { id, amount } = action.payload;
            const acc = state.accounts.find(acc => acc.id === id);
            if (acc && acc.balance >= amount) {
                acc.balance -= amount;
            }
        }
    }
});

export const { createAccount, getAccountDetails, deposit, withdraw } =
bankSlice.actions;

const store = configureStore({
    reducer: {
        bank: bankSlice.reducer
    }
});


store.dispatch(createAccount([1, "Siva", 1000]));
store.dispatch(createAccount([2, "Krishna", 2000]));
store.dispatch(createAccount([3, "Ram", 2500]));
store.dispatch(createAccount([4, "Vishnu", 2750]));

store.dispatch(deposit({ id: 1, amount: 500 }));


store.dispatch(withdraw({ id: 2, amount: 100 }));
store.dispatch(withdraw({ id: 3, amount: 100 }));
store.dispatch(withdraw({ id: 4, amount: 100 }));

console.log(store.getState().bank.accounts);