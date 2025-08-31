import React from 'react'

const SideBar = ({ showHandlers }) => {
  return (
    <div className="sideBar">
      <ul>
        {showHandlers.showFirmTitle ? <li onClick={showHandlers.showFirmHandler}>Add Firm</li> : ""}
        <li onClick={showHandlers.showProductHandler}>Add Product</li>
        <li onClick={showHandlers.showAllProductsHandler}>All Products</li>
        <li>User Details</li>
      </ul>
    </div>
  )

}

export default SideBar