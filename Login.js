import { useContext, useState } from 'react';
import './style.css';
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from '../context/authContext'; // Removed duplicate `login` import

function Login() {
    const [inputs, setInputs] =useState({
      username:"",
      password:"",
    })
  
    const [err, setError] = useState(null)
  const navigate = useNavigate()
   const { login } = useContext(AuthContext);

    const handleChange = e =>{
      setInputs(prev=>({...prev, [e.target.name]: e.target.value}))
    }
    const handleSubmit =async e =>{
       e.preventDefault();
      try {
        await login(inputs)
      navigate("/")
      } catch (err) {
        setError(err.response.data)
      }
    }
  
  return (
    <>
    <div className='page-container'>
      <div className='login-content'>
          <div className="background"></div>
  <div className="login-box">
    <h2>Login</h2>
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="username">Username</label>
        <input type="text" id="username" placeholder="Enter your username" required name='username' onChange={handleChange}/>
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>
        <input type="password" id="password" placeholder="Enter your password" required name='password'onChange={handleChange}/>
      </div>

      <button type="submit">Login</button>
      {err && <p>{err}</p>}
      <p className="register-link">Don’t have an account? <Link to="/register">Register</Link></p>
    </form>
  </div>
      </div>
    </div>
    </>
  )
}

export default Login