import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface IAuthState {
  isAuth?: boolean;
  type: string | null;
  data:any;
  token:{
    access:string | null,
    refresh:string | null
  }
}

const initialState: IAuthState = {
  isAuth: false,
  type: "CUSTOMER",
  data: {},
  token:{
    access:null,
    refresh:null
  }
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<IAuthState>) => {
      state.isAuth = true;
      state.type =  action.payload.type;
      state.data = action.payload.data;
      state.token = action.payload.token;
    },

    setAccessToken:(state, action: PayloadAction<string>) => {
      state.token.access = action.payload;
    },

    setRefreshToken:(state, action: PayloadAction<string>) => {
      state.token.refresh = action.payload;
    },

    logout: (state) => {
      state.isAuth = false;
      state.type =  null;
      state.data = {};
      state.token.access = null;
      state.token.refresh = null;
    },
  },
});

// Action creators are generated for each case reducer function
export const { login, logout,setAccessToken,setRefreshToken } = authSlice.actions;

export const authReducer = authSlice.reducer;
export const authState = (state:any) => state.auth;
