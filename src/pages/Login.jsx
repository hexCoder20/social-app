import React,{useState} from 'react';
import {useDispatch} from 'react-redux';
import { loginUser,signupUser } from '../redux/slices/authSlice';

function Login(){
    const[email,setEmail] = useState('');
    const[password,setPassword] = useState('');
    const[isSignup,setIsSignup] = useState(false);

    const dispatch = useDispatch();

    const handleSubmit = (e)=>{
        e.preventDefault();
        if(isSignup){
            dispatch(signupUser({email,password}))
        }else{
            dispatch(loginUser({email,password}))
        }
    }

    return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isSignup ? 'Join Social App' : 'Welcome Back'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>
        <p onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
        </p>
      </div>
    </div>
  );
};

export default Login;
