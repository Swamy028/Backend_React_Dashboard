import React from "react";
import { useNavigate } from "react-router-dom";


const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="notfound-container">
      <img src="/FOR-WEB-404-astronaut.jpg" alt="Page Not Found" className="notfound-image" />

      <h1 className="notfound-title">404</h1>
      <h2 className="notfound-subtitle">Oops! Page not found.</h2>

      <p className="notfound-text">
        The page you’re looking for might have been moved, deleted,
        or perhaps never existed. Don’t worry—you can head back safely!
      </p>

      <button className="notfound-button" onClick={() => navigate("/")}>
        Go Back Home
      </button>
    </div>
  );
};

export default PageNotFound;

