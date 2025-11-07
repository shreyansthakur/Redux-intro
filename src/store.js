import { applyMiddleware, combineReducers, createStore } from "redux";
import { AccountReducer } from "./Features/Accounts/accountSlice";
import { CustomerReducer } from "./Features/Customers/customerSlice";
import { thunk } from "redux-thunk";
const rootReducer = combineReducers({
  account: AccountReducer,
  customer: CustomerReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
// const initialAccount = {
//   balance: 0,
//   loanPurpose: "",
//   loan: 0,
// };

// const inititalCustomer = {
//   fullName: "",
//   NationaID: "",
//   CreatedAt: "",
// };

// function AccountReducer(state = initialAccount, action) {
//   switch (action.type) {
//     case "account/deposit":
//       return { ...state, balance: state.balance + action.payload };

//     case "account/withdraw":
//       return { ...state, balance: state.balance - action.payload };

//     case "account/requestLoan":
//       if (state.loan > 0) return state;
//       return { ...state, loan: action.payload };

//     case "account/payLoan":
//       return {
//         ...state,
//         loan: 0,
//         loanPurpose: "",
//         balance: state.balance - state.loan,
//       };
//     default:
//       return state;
//   }
// }

// function CustomerReducer(state = initialCustomer, action) {
//   switch (action.type) {
//     case "customer/createCustomer":
//       return {
//         ...state,
//         fullName: action.payload.fullName,
//         NationaliD: action.payload.NationaID,
//       };

//     case "customer/updatecustomer":
//       return { ...state, fullName: action.payload };

//     default:
//       return state;
//   }
// }

// function deposite(amount) {
//   return { type: "account/deposite", payload: amount };
// }

// function withdraw(amount) {
//   return { type: "account/withdraw", payload: amount };
// }

// function requesloant(amount, purpose) {
//   return { type: "account/requestLoan", payload: { amount, purpose } };
// }

// function paloany() {
//   return { type: "account/payloan" };
// }
