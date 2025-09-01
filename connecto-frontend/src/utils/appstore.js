import { configureStore } from "@reduxjs/toolkit";
import  userReducer  from "./userSlice";
import postReducer from "./postSlice"
import feedReducer from './feedSlice'

const appstore = configureStore({
    reducer:{
        user:userReducer,
        post:postReducer,
        feed:feedReducer
    }
});

export default appstore;