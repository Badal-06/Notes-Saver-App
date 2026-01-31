import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

interface Paste {
  _id: string;
  title: string;
  content: string;
}

export interface PasteState {
  pastes : Paste[];   // you can replace `any` with a proper type later
}

const initialState: PasteState = {
  pastes:localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes") || "[]")
  : []
}

// localStorage.setItem("pastes", JSON.stringify([{ id: 1, text: "hello" }]));


// const initialState: PasteState = {
//   pastes: localStorage.getItem("pastes")
//     ? JSON.parse(localStorage.getItem("pastes") as string) // guaranteed JSON string
//     : []
// };


export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast("paste Created Successfully")
    },
    updateToPastes: (state,action) => {
      const paste = action.payload
      const index = state.pastes.findIndex((item) => item._id === paste._id)

      if (index>=0){
        state.pastes[index] = paste
        localStorage.setItem("paste",JSON.stringify(state.pastes))
        toast.success("Paste updated")
      }
    },
    resetAllPaste: (state, action) => {
      state.pastes =[]
      localStorage.removeItem("pastes")
    },
    removeFromPastes:(state,action) => {
      const pasteId=action.payload;
      console.log(pasteId);
      const index =state.pastes.findIndex((item)=>item._id===pasteId);

      if(index>=0){
        state.pastes.splice(index,1);
        localStorage.setItem("pastes",JSON.stringify(state.pastes));
        toast.success("Paste deleted");
      }

    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPaste, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer