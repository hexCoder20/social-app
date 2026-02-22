import React,{useEffect} from 'react';
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';
import {Provider,useDispatch,useSelector} from 'react-redux';
import {onAuthStateChanged} from 'firebase/auth';
import {auth} from './firebase';
import { store } from './redux/store';
import { setUser } from './redux/slices/authSlice';

import Login from './pages/Login';
import Home from './pages/Home';

function AppContent(){
  const dispatch = useDispatch();
  const user = useSelector((state)=>state.auth.user);

  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
      dispatch(setUser(currentUser));
    });
    return unsubscribe;
  },[dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/home" /> : <Login />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

function App(){
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;