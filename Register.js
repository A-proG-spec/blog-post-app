import React, { useState } from 'react'
import './style.css'
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"

function Register() {
  const [inputs, setInputs] =useState({
    username:"",
    email:"",
    password:"",
  })

  const [err, setError] = useState(null)
const navigate = useNavigate()

  const handleChange = e =>{
    setInputs(prev=>({...prev, [e.target.name]: e.target.value}))
  }
  const handleSubmit =async e =>{
     e.preventDefault();
    try {
    await axios.post("http://localhost:8000/api/auth/register", inputs);
    navigate("/login")
    } catch (err) {
      setError(err.response.data)
    }
  }

  return (
    <div className='page-container'>
    <div className='login-content'>
  <div className="background"></div>
  <div className="login-box">
    <h2>Register</h2>
    <form  onSubmit={handleSubmit}>  
      <div className="input-group">
        <label htmlFor="username">Username</label>
        <input type="text" id="username" placeholder="Choose a username" required onChange={handleChange} name='username' />
      </div>

      <div className="input-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="Enter your email" required  onChange={handleChange} name='email'/>
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>
        <input type="password" id="password" placeholder="Create a password" required  onChange={handleChange} name='password'/>
      </div>

      <button type='submit' >Register</button>
      {err && <p>{err}</p>}
      <p className="register-link">Already have an account? <Link to="/login">Login</Link></p>
    </form>
  </div>
    </div>
    </div>
  )
}

export default Register