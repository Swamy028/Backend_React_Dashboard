import React,{useState} from 'react'
import { API_URL } from '../../data/apiPath';

const AddProduct = () => {

  const [productName,setProductName]=useState("");
  const [price,setPrice]=useState("");
  const [category,setCategory]=useState([]);
  const [bestseller,setBestseler]=useState(false);
  const [description,setDescription]=useState("");
  const [image,setImage]=useState(null);

  const handleChangeCategory=(e)=>{
    const value=e.target.value;
    if(category.includes(value)){
      setCategory(category=>category.filter(item=>item!==value));
    }else{
      setCategory([...category,value]);
    }
  }

  const handlerBestseller=(e)=>{
    const value=e.target.value==='true';
    setBestseler(value);
  }

  function handleImageUpload(e){
    const image=e.target.files[0];
    setImage(image);
  }
  const handleAddProduct=async(e)=>{
    e.preventDefault();
    try {
      const loginToken=localStorage.getItem('loginToken')
      const firmId=localStorage.getItem('firmId');

      if(!loginToken||!firmId){
        alert("user not authenticated")
        console.log("user not authenticated");
        return;
      }
      const formData=new FormData();
      formData.append('productName',productName);
      formData.append('price',price);
      formData.append('description',description);
      formData.append('image',image);
      category.forEach(val=>formData.append('category',val));
      formData.append('bestseller',bestseller);

      const response=await fetch(`${API_URL}/product/add-product/${firmId}`,{
        method:'POST',
        body:formData
      })
      const data=await response.json();

      if(response.ok){
        alert('product added succesfully');
        console.log('product data is ',data)
        setProductName("");
        setPrice("");
        setCategory([]);
        setBestseler(false);
        setDescription("");
        setImage(null);
      }

    } catch (error) {
      alert('adding failed');
      console.log(error)
    }
  }



  return (
    <div className="firmSection">
      <form className="tableForm" onSubmit={handleAddProduct}>
        <h3>Add Product</h3>

        <label>Product Name</label>
        <input type="text" value={productName} onChange={(e)=>setProductName(e.target.value)}/><br />

        <label>Price</label>
        <input type="text" value={price} onChange={(e)=>setPrice(e.target.value)}/><br />

        {/* Category Checkboxes */}
        <div className="checkboxGroupBox">
          <h4>Category</h4>
          <div className="checkboxRow">
            <label>
              <input type="checkbox" checked={category.includes('veg')} value="veg" onChange={handleChangeCategory} />
              Veg
            </label>
            <label>
              <input type="checkbox" checked={category.includes('non-veg')} value='non-veg' onChange={handleChangeCategory} />
              Non-Veg
            </label>
          </div>
        </div><br/>

        {/* Bestseller Checkboxes */}
        <div className="checkboxGroupBox">
          <h4>Bestseller</h4>
          <div className="checkboxRow">
            <label>
              <input type="radio" value='true' name='bestsseller' 
              onChange={handlerBestseller}/>
              Yes
            </label>
            <label>
              <input type="radio" value='false' name='bestsseller' 
              onChange={handlerBestseller} />
              No
            </label>
          </div>
        </div><br/>

        <label>Description</label>
        <input type="text" value={description} 
        onChange={(e)=>setDescription(e.target.value)} /><br />

        <label>Product Image</label>
        <input type="file" onChange={handleImageUpload}/><br />

        <div className="btnSubmit">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  )
}

export default AddProduct
