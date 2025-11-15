import React, { useState } from 'react'
import amazonImage from '../assets/amc.img.png'
import { Link, useNavigate } from 'react-router-dom';

export default function Signinpage() {
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();
  const login=()=>{
    const newuser={
      name:username,
      password:password,
    };

    const existinguser =JSON.parse(localStorage.getItem("newuser"))
    if (newuser.name===existinguser.name){
      if(newuser.password===existinguser.password){
        alert('Login successfull');
        navigate('./');
      }
      else{
        alert('incorrect password');
      }
    
     } else{
      alert('incorrect username');
    }
  }
  
    
      
       return (
    <div className='main-box'>
      <div className='amazon-logo'>
        <img src={amazonImage} alt="Amazon logo"/>
        </div>
  
        <div className='sub-box'>
        <h3 className='user-name'>Username</h3>
        <input type="text" onChange={(e)=>setUsername(e.target.value)} ></input>
        </div>
        <div>
            <h3 className='pass-word'>Password</h3>
            <input type="text"onChange={(e)=>setPassword(e.target.value)}></input>
        </div>
        <button onClick={login} className='btn'>Login</button>
        <div>
          <p>Don't have an account?</p>
          <Link to="/register">register</Link>
        </div>
      
    </div>

  );
}
