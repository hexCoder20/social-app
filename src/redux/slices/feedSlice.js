import {createSlice} from '@reduxjs/toolkit';

const feedSlice = createSlice({
    name:'feed',
    initialState:{
        posts:[],
        isLoading:false
    },
    reducers:{
        setPosts:(state,action)=>{
            state.posts = action.payload;
            state.isLoading = false;
        },
        addPosts:(state,action)=>{
            state.posts.unshift(action.payload);
        },
        likePost:(state,action)=>{
            const postId = action.payload;
            const post = state.posts.find((p)=>p.id === postId);
            if(post){
                post.likes = (post.likes || 0);
            }
        }
    }
});

export const {setPosts,addPosts,likePost} = feedSlice.actions;
export default feedSlice.reducer;
