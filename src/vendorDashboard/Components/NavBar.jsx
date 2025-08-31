import React from 'react'

const NavBar = ({ showHandlers }) => {
  const firmName = localStorage.getItem('firmName');

  return (
    <div className="navSection">
      <div className="company">
        Vendor Dashboard
      </div>
      <div>
        {showHandlers.showLogout ? <h4>FirmName : {firmName}</h4> : ""}
      </div>
      <div className="userAuth">
        {!showHandlers.showLogout ?
          <>
            <span onClick={showHandlers.showLoginHandler}>Login / </span>
            <span onClick={showHandlers.showRegisterHandler}> Register</span>
          </>
          :
          <span onClick={showHandlers.logOutHandler}>Logout</span>
        }

      </div>
    </div>
  )
}

export default NavBar








