import React, { useState, useEffect } from 'react'
import NavBar from '../Components/NavBar'
import SideBar from '../Components/SideBar'
import Login from '../Components/forms/Login'
import Register from '../Components/forms/Register'
import AddFirm from '../Components/forms/AddFirm'
import AddProduct from '../Components/forms/AddProduct'
import { Routes, Route } from 'react-router-dom';
import WelcomePage from '../Components/forms/WelcomePage'
import AllProducts from '../Components/AllProducts'

const LandingPage = () => {

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showFirm, setShowFirm] = useState(false);
  const [showProduct, setShowProduct] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [showFirmTitle, setShowFirmTitle] = useState(true);


  useEffect(() => {
    const loginToken = localStorage.getItem('loginToken');
    if (loginToken) {
      setShowLogout(true);
    }
    console.log(1)
  }, []);

  useEffect(() => {
    const firmName = localStorage.getItem('firmName');
    if (firmName) {
      setShowFirmTitle(false);
    }
  }, [])

  const logOutHandler = () => {
    const lout = confirm('are you sure to logout');
    if (lout) {
      localStorage.removeItem('loginToken');
      localStorage.removeItem('firmId');
      localStorage.removeItem('firmName');
      setShowLogout(false);
      setShowFirmTitle(true);
      // window.location.reload();
    }

  }

  const showAllProductsHandler = () => {
    if (showLogout) {
      setShowLogin(lg => false);
      setShowRegister(rg => false);
      setShowFirm(false);
      setShowProduct(fl => false);
      setShowWelcome(false);
      setShowAllProducts(true);
    } else {
      alert('please login first ')
      setShowLogin(true);
    }
  }

  const showLoginHandler = () => {
    setShowLogin(lg => true);
    setShowRegister(rg => false);
    setShowAllProducts(false);
    setShowFirm(false);
    setShowProduct(fl => false);
    setShowWelcome(false);
    setShowAllProducts(false);
  }
  const showRegisterHandler = () => {
    setShowRegister(rg => true);
    setShowLogin(lg => false);
    setShowFirm(false);
    setShowProduct(fl => false);
    setShowWelcome(false);
    setShowAllProducts(false);
  }
  const showFirmHandler = () => {
    if (showLogout) {
      setShowFirm(true);
      setShowRegister(rg => false);
      setShowLogin(lg => false);
      setShowProduct(fl => false);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert('please login first ')
      setShowLogin(true);
    }

  }
  const showProductHandler = () => {
    if (showLogout) {
      setShowProduct(fl => true);
      setShowFirm(false);
      setShowRegister(rg => false);
      setShowLogin(lg => false);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert('please login first ')
      setShowLogin(true);
    }

  }
  const showWelcomeHandler = () => {
    setShowWelcome(true);
    setShowProduct(fl => false);
    setShowFirm(false);
    setShowRegister(rg => false);
    setShowLogin(lg => false);
    setShowAllProducts(false);
  }

  return (
    <>
      <NavBar showHandlers={{ showLoginHandler, showRegisterHandler, showLogout, logOutHandler }} />
      <div className="collectionSection">
        <SideBar showHandlers={{ showFirmHandler, showProductHandler, showAllProductsHandler, showFirmTitle }} />

        {showFirm && showLogout && <AddFirm />}
        {showProduct && showLogout && <AddProduct />}
        {showWelcome && <WelcomePage />}
        {showAllProducts && showLogout && <AllProducts />}

        {showLogin && <Login showWelcomeHandler={showWelcomeHandler} />}
        {showRegister && <Register showLoginHandler={showLoginHandler} />}

      </div>


    </>
  )
}

export default LandingPage