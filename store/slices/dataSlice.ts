import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { DATA_TYPES } from "@/utils/constant";

export interface IModalState {
  type?: string | null;
  data?: any;
}

export interface IModalStateData {
  ASTROLOGERS: IModalState;
  ASTROLOGER: IModalState;
  PROFILE: IModalState;
}

const initialState: IModalStateData = {
  ASTROLOGERS: {},
  ASTROLOGER: {},
  PROFILE: {}
};

export const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    setCoreData: (state, action: PayloadAction<IModalState>) => {
      switch (action.payload.type) {
        case DATA_TYPES.ASTROLOGERS:
          state.ASTROLOGER.type = action.payload.type;
          if(state.ASTROLOGERS.data){
            state.ASTROLOGERS.data = [...state.ASTROLOGERS.data,...action.payload.data];
          }
          else{
            state.ASTROLOGERS.data = action.payload.data;
          }
          
          return;
        case DATA_TYPES.ASTROLOGER:
          state.ASTROLOGER = action.payload;
          return;
        case DATA_TYPES.PROFILE:
          state.PROFILE = action.payload;
          return;
        default:
          return;
      }
    },
  },
});

export const setData = (dispatch: any, type: string, data = {}) => {
  console.log("setData Called : ",type,data);
  dispatch(
    setCoreData({  type: type.toLocaleUpperCase(), data: data })
  );
};

export const deleteData = (dispatch: any, type: string) => {
  dispatch(
    setCoreData({ type: type.toLocaleUpperCase(), data: {} })
  );
};

// Action creators are generated for each case reducer function
export const { setCoreData } = dataSlice.actions;

export const dataReducer = dataSlice.reducer;
export const dataState = (state: any) => state.data;
