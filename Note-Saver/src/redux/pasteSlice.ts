import { createSlice } from '@reduxjs/toolkit'

export interface PasteState {
  pastes: any[]   // you can replace `any` with a proper type later
}

const initialState: PasteState = {
  pastes:localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes") || "[]")
  : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
        
    },
    updateToPastes: (state,action) => {
      
    },
    resetAllPaste: (state, action) => {
      
    },
    removeFromPastes:(state,action) => {

    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPaste, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer