import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { MODAL_TYPES } from "@/utils/constant";

export interface IModalState {
  isOpen?: boolean;
  type?: string | null;
  data?: any;
}

export interface IModalStateData {
  REGISTER: IModalState;
  LOGIN: IModalState;
  LOGIN_OTP: IModalState;
  CALL: IModalState;
  CHAT: IModalState;
  ADD_BALANCE: IModalState;
  PAYMENT: IModalState;
  APPOINTMENT: IModalState;
  LOW_BALANCE_WARNING: IModalState;
  YOUR_SAWAL: IModalState;
  LAST_YOUR_SAWAL_DATA: IModalState;
}

const initialState: IModalStateData = {
  REGISTER: { isOpen: false },
  LOGIN: { isOpen: false },
  LOGIN_OTP: { isOpen: false },
  CALL: { isOpen: false },
  CHAT: { isOpen: false },
  ADD_BALANCE: { isOpen: false },
  PAYMENT: { isOpen: false },
  APPOINTMENT: { isOpen: false },
  LOW_BALANCE_WARNING: { isOpen: false },
  YOUR_SAWAL: { isOpen: false },
  LAST_YOUR_SAWAL_DATA: { isOpen: false },
};

export const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<IModalState>) => {
      switch (action.payload.type) {
        case MODAL_TYPES.LOGIN:
          state.LOGIN = action.payload;
          return;
        case MODAL_TYPES.REGISTER:
          state.REGISTER = action.payload;
          return;
        case MODAL_TYPES.LOGIN_OTP:
          state.LOGIN_OTP = action.payload;
          return;
        case MODAL_TYPES.CALL:
          state.CALL = action.payload;
          return;
        case MODAL_TYPES.CHAT:
          state.CHAT = action.payload;
          return;
        case MODAL_TYPES.ADD_BALANCE:
          state.ADD_BALANCE = action.payload;
          return;
        default:
          return;
      }
    },
  },
});

export const modalOpen = (dispatch: any, type: string, data = {}) => {
  dispatch(
    setData({ isOpen: true, type: type.toLocaleUpperCase(), data: data })
  );
};

export const modalClose = (dispatch: any, type: string) => {
  dispatch(
    setData({ isOpen: false, type: type.toLocaleUpperCase(), data: {} })
  );
};

// Action creators are generated for each case reducer function
export const { setData } = modalSlice.actions;

export const modalReducer = modalSlice.reducer;
export const modalState = (state: any) => state.modal;
