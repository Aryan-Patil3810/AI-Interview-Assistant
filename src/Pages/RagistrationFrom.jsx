import React, { useState } from 'react'
import { useNavigate,Link } from 'react-router-dom'
import "./Auth.css";


const RagistrationFrom = () => {

  const navigate = useNavigate(); // use Navigate Call

  const [form, setForm] = useState({
    name:'',
    email:'',
    password:'',
    mobileno:'',
    Address:''
  })

  const changeHandler = (e) =>{
    setForm({
      ...form,
      [e.target.name] : e.target.value
    })
  }

  const Submithandler = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify(form))
    alert('User Registered Successfully..')
    setForm({
      name:'',
      email:'',
      password:'',
      mobileno:'',
      Address:''
    });
    navigate('/Login');
  }

  return (
    <>

    <div className="auth-page">

      <div className="auth-card register-card">

        <h1>Create Account </h1>

        <p>
          Register and start AI-powered
          interview practice.
        </p>

        <form onSubmit={Submithandler}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={changeHandler}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={changeHandler}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={changeHandler}
            required
          />

          <input
            type="text"
            name="mobileno"
            placeholder="Mobile Number"
            onChange={changeHandler}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            onChange={changeHandler}
            required
          />

          <button type="submit">
            Create Account
          </button>

        </form>

        <div className="auth-footer">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </div>

      </div>

    </div>
    </>
  )
}

export default RagistrationFrom
