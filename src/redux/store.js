import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import feedReducer from './slices/feedSlice';
export const store = configureStore({
    reducer: {
        auth: authReducer,
        feed: feedReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
        ignoredActions: [
          'auth/setUser', 
          // FIX: Removed 'User' to match the slice string 'auth/login'
          'auth/login/fulfilled', 
          // FIX: Removed 'User' to match the slice string 'auth/signup'
          'auth/signup/fulfilled',
          'feed/setPosts',
          'feed/addPosts' 
        ],
        ignoredPaths: ['auth.user', 'feed.posts'],
      },
        })

})