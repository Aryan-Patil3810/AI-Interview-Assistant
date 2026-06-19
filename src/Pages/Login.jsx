import React, { useState } from 'react'

import { useNavigate,Link } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // use Navigate Hook 

  const HandleLogin = (e) => {
    e.preventDefault();
    // get the Data Local Storage
    const User = JSON.parse(localStorage.getItem("user"))
    if(!User){
      alert('User Not Found')
      return;  // stop this if Condition
    }

    if(User.email === email && User.password === password){
      alert('Login Sucessfully..')
      navigate('/Dashboard')
    }else{
      alert('Email and Password Not Match')
    }

    
  }
  return (
    <>

    <div className="auth-page">

      <div className="auth-card">

        <h1>Welcome Back </h1>

        <p>
          Login and continue your interview
          preparation journey.
        </p>

        <form onSubmit={HandleLogin}>

          <input
            type="email"
            placeholder="Email Address"
            required
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Login
          </button>

        </form>

        <div className="auth-footer">

          Don't have an account?

          <Link to="/RagistrationFrom">
            Register
          </Link>

        </div>

      </div>

    </div>
      
    </>
  )
}

export default Login
