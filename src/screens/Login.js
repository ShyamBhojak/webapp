import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function Login() {
  let navigate = useNavigate()
  const [credentials, setCredentials] = useState({email: "", password: "" })
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/loginuser", {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password
      })
    });
    const json = await response.json();
    console.log(json);
    if (!json.success) {
      alert("Enter Valid Credentials")
    } else {
        localStorage.setItem("authToken",json.authToken)
        console.log(localStorage.getItem("authToken"))
        alert("Loggedin Successfully!")
        // window.location.href='/'
        navigate('/')
    }
  }
  const onChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value })
  }

  return (
    <>
      <form className='container my-4' style={{ "width": "50%" }} onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" name='email' value={credentials.email} onChange={onChange} aria-describedby="emailHelp" required />
          <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" name='password' value={credentials.password} onChange={onChange} required />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
        <Link to='/login' className='m-3 btn btn-success' >I am a new user!</Link>
      </form>
    </>
  )
}
