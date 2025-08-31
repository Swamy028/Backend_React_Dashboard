import React from 'react'
import { useState } from 'react'

const Register = ({ showLoginHandler }) => {

  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""

  })

  const handleIpChange = (e) => {
    setData(data => ({
      ...data, [e.target.name]: e.target.value
    }))
  }
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://backend-node-swiggy-clone.onrender.com/vendor/register',
        {
          method: 'POST',
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        }
      )
      if (!response.ok) {

        throw new Error(`Server error: ${response.status}`);
      }

      setData(data => ({
        userName: "",
        email: "",
        password: ""
      }))
      showLoginHandler();

      const result = await response.json();
      console.log("✅ Vendor registered:", result);

    } catch (error) {
      console.error("❌ Error registering vendor:", error);
    }
  }
  return (
    <div className="registerSection">
      <form className="authForm" onSubmit={handleSubmit}>
        <h3>Vendor Register</h3>
        <label>User Name</label>
        <input type="text" name="username" value={data.username || ""} onChange={handleIpChange} placeholder='enter user name' />
        <br></br>
        <label >Email</label>
        <input type="text" name="email" value={data.email || ""} onChange={handleIpChange} placeholder='Enter your email' />
        <br />
        <label >Password</label>
        <input type="password" name="password" value={data.password || ""} onChange={handleIpChange} placeholder='Enter your password' />
        <br />
        <div className="btnSubmit">
          <button type="submit">submit</button>
        </div>
      </form>
    </div>
  )
}

export default Register