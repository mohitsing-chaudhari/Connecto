import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name:"feed",
    initialState:[],
    reducers:{
        addFeed : (state,action)=>{
            return action.payload
        },
        addLike: (state, action) => {
            const { postId, userId } = action.payload;
            const post = state.find((p) => p._id === postId);
            if (post) {
                if (post.likes.includes(userId)) {
                // Already liked → Unlike
                post.likes = post.likes.filter((id) => id !== userId);
                } else {
                // Not liked → Like
                post.likes.push(userId);
                }
            }
        },
        removeFeed: (state, action) => {
            return state.filter(post => post._id !== action.payload);
        }
    }
});

export const {addFeed,addLike,removeFeed} = feedSlice.actions;
export default feedSlice.reducer;