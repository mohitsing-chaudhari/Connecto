import { createSlice } from "@reduxjs/toolkit";

const postSlice = createSlice({
    name:"post",
    initialState:null,
    reducers:{
        addPost : (state,action)=>{
            return action.payload
        },
        delPost:(state,action)=>{
            return [];
        }
    }
});

export const{addPost,delPost} = postSlice.actions;
export default postSlice.reducer;