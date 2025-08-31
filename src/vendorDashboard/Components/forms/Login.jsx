import React, { useState } from 'react'
import { API_URL } from '../../data/apiPath';

const Login = ({ showWelcomeHandler }) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/vendor/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      

      const data = await response.json();
      

      if (response.ok) {
       
        alert('login success');
        localStorage.setItem('loginToken', data.token);
        showWelcomeHandler();
        console.log(data);

        const vendor = await fetch(`${API_URL}/vendor/single-vendor/${data.vendorId}`);
        const vendorData = await vendor.json();

        if (!vendor.ok) {
          console.log('add you firm')
          window.location.reload();
          return;
        }
        localStorage.setItem('firmId', vendorData.vendorFirmId);
        localStorage.setItem('firmName', vendorData.vendor.firm[0].firmName);
        console.log(vendorData)
        console.log(vendorData.vendorFirmId);
      }


      window.location.reload();
      showWelcomeHandler();

    } catch (error) {
      console.log('error is', error);
    }
  }

  return (
    <div className="loginSection">

      <form className="authForm" onSubmit={loginHandler}>
        <h3>Vendor Login</h3>
        <label >Email</label>
        <input type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter your email' />
        <br />
        <label >Password</label>
        <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter your password' />
        <br />
        <div className="btnSubmit">
          <button type="submit">submit</button>
        </div>
      </form>
    </div>
  )
}

export default Login