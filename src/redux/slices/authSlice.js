import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import{signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut} from 'firebase/auth';

import {auth} from '../../firebase';

export const loginUser = createAsyncThunk('auth/login',
    async({email,password})=>{
        const userCredentials = await signInWithEmailAndPassword(auth,email,password);
        return userCredentials.user; 
    }
)

export const signupUser = createAsyncThunk('auth/signup',
    async({email,password})=>{
        const userCredentials = await createUserWithEmailAndPassword(auth,email,password);
        return userCredentials.user;
    }
);

export const logoutUser = createAsyncThunk('auth/signout',
    async()=>{
        await signOut(auth);
    }
)


const authSlice = createSlice({
    name:'auth',
    initialState:{
        user:null,
        isLoading:true
    },
    reducers:{
        setUser:(state,action)=>{
            state.user = action.payload;
            state.isLoading=false;
        },
    },
    extraReducers:(builder)=>{
        builder.addCase(loginUser.fulfilled,(state,action)=>{
            state.user = action.payload;
            state.isLoading = false;
        })

        .addCase(loginUser.rejected,(state)=>{
            state.user = null;
            state.isLoading = false;
        })

        .addCase(signupUser.fulfilled,(state,action)=>{
            state.user = action.payload;
            state.isLoading = false;
        })
        .addCase(logoutUser.fulfilled,(state)=>{
            state.user = null;
        })
    }

});

export const {setUser} = authSlice.actions;

export default authSlice.reducer;