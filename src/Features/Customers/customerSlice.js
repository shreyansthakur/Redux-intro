import { createSlice } from "@reduxjs/toolkit";
import Customer from "./Customer";

const initialState = {
  fullName: "",
  nationaId: "",
  CreatedAt: "",
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    createCustomer: {
      prepare(fullName, nationalId) {
        return {
          payload: {
            fullName,
            nationalId,
            CreatedAt: new Date().toISOString(),
          },
        };
      },
      reducer(state, action) {
        state.fullName = action.payload.fullName;
        state.nationalId = action.payload.nationaId;
        state.CreatedAt = new Date().toISOString();
      },
    },
    updatecustomer(state, action) {
      state.fullName = action.payload;
    },
  },
});

export const { createCustomer, updatecustomer } = customerSlice.actions;

export default customerSlice.reducer;
/*
export function CustomerReducer(state = initialCustomer, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalId: action.payload.nationaId,
      };

    case "account/updatecustomer":
      return { ...state, fullName: action.payload };

    default:
      return state;
  }
}

export function createCustomer(fullName, nationalId) {
  return {
    type: "customer/createCustomer",
    payload: { fullName, nationalId, CreatedAt: new Date().toISOString() },
  };
}
export function updateName(fullName) {
  return { type: "account/updatecustomer", payload: fullName };
}
*/
