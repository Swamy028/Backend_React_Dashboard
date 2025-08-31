import React, { useState, useEffect } from 'react'
import { API_URL } from '../data/apiPath';


const AllProducts = () => {

  const [products, setProducts] = useState([]);

  const productHandler = async () => {
    const firmId = localStorage.getItem('firmId');
    try {
      if (!firmId) {
        return;
      }
      const response = await fetch(`${API_URL}/product/${firmId}/products`);
      const newproductsData = await response.json();
      setProducts(newproductsData.products);
      console.log('pds are', newproductsData.products);
    } catch (error) {
      console.log("failed to fetch products", error);
      alert('failed to fetch products')
    }
  }

  useEffect(() => {
    productHandler();
    console.log("this is from useEffect")
  }, [])

  const deleteProductById = async (productId) => {

    const isConfirmed = window.confirm("Are you sure you want to delete this product?");
    if (!isConfirmed) return;
    try {
      const response = await fetch(`${API_URL}/product/${productId}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setProducts(products.filter(product => product._id !== productId));

        alert('product deleted successfully');

      } else {
        console.error("Failed to delete product");
      }
    } catch (error) {
      console.log(error)
    }

  }

  return (
    <div>
      {!products ?
        (
          <p>NO products Added</p>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>productName</th>
                <th>price</th>
                <th>Image</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {products.map(item => {
                return (

                  <tr key={item._id}>
                    <td>{item.productName}</td>
                    <td>{item.price}</td>
                    <td><img src={`${API_URL}/uploads/${item.image}`} alt={item.productName}
                      style={{ height: '50px', width: '50px', borderRadius: "8px" }} /></td>
                    <td><button className='delete-btn' onClick={() => deleteProductById(item._id)}>delete</button></td>
                  </tr>

                )
              }
              )}
            </tbody>
          </table>
        )}
    </div>
  )
}

export default AllProducts