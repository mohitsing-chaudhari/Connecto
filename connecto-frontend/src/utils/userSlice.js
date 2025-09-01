import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:null,
    reducers:{
        addUser : (state,action)=>{
            return action.payload;
        },
        removeUser:(state,action)=>{
            return null;
        },
        // updateFollowing: (state, action) => {
        //     state.user.following.push(action.payload);
        // },
        // removeFollowing: (state, action) => {
        //     state.user.following = state.user.following.filter(
        //         (id) => id !== action.payload
        //     );
        // },
    }
});

export const{addUser,removeUser} = userSlice.actions;
export default userSlice.reducer;