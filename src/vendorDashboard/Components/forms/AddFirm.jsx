import React,{useState,useEffect} from 'react'
import { API_URL } from '../../data/apiPath';

const AddFirm = () => {

  const [firmName,setFirmName]=useState("");
  const [area,setArea]=useState("");
  const [category,setCategory]=useState([]);
  const [region,setRegion]=useState([]);
  const [offer,setOffer]=useState("");
  const [image ,setImage ]=useState(null);


  const handleAddFirm=async(e)=>{
    e.preventDefault();
    try {
      const loginToken=localStorage.getItem('loginToken');
      if(!loginToken){
        console.error('user not authenticated')
        return;
      }

      const formData=new FormData();
      formData.append('firmName',firmName);
      formData.append('area',area);
      formData.append('offer',offer);
      category.forEach(cat=>formData.append('category',cat));
      region.forEach(reg=>formData.append('region',reg));
      formData.append('image',image)

      
      const response=await fetch(`${API_URL}/firm/add-firm`,{
        method:'POST',
        headers:{'token':loginToken},
        body:formData
      })
      const data=await response.json();

      if(response.ok){
        console.log(data);

        localStorage.setItem('firmId',data.firmId);
        localStorage.setItem('firmName',data.firmName);
        //window.location.reload();

        alert('firm added successfully')
        setFirmName("");
        setArea("");
        setCategory([]);
        setOffer("");
        setRegion([]);
        setImage(null);

      }else if(data.msg==="vendor can only have one firm"){
        alert("firm already existed, vendor can have only one firm")
        console.log(data.msg)
        return;
        
      }else{
        alert('failed to add firm')
      }

    } catch (error) {
      console.log(error);
    }
  }

  const handleImageUpload=(e)=>{
    const image=e.target.files[0];
    setImage(image);
  }

  const handleCategoryChange=(e)=>{
    const value=e.target.value;   
      setCategory(category=>{
           const updated=category.includes(value)?
                  category.filter(item=>item!==value):
                  [...category,value];
          
          return updated;
      });
  }



  const handleRegionChange=(e)=>{
    const value=e.target.value;
    if(region.includes(value)){
      setRegion(region.filter(item=>item!==value))
    }else{
      setRegion([...region,value]);
    }
   
  }


  return (
    <div className="firmSection">
      <form className="tableForm" onSubmit={handleAddFirm}>
        <h3>Add Firm </h3>
        <label >Firm Name :</label>
        <input 
          type="text" 
          name="firmName" 
          value={firmName} 
          onChange={(e)=>setFirmName(e.target.value)}
        /><br/>

         <label >Area :</label>
        <input  
          type="text" 
          name="area" 
          value={area} 
          onChange={(e)=>setArea(e.target.value)}
        /><br/>

        <div className="checkboxGroupBox">
         <label>Category :</label>
         <div className="checkboxGroup">
          <label>
            <input type="checkbox" checked={category.includes('veg')} onChange={handleCategoryChange} value="veg" /> Veg
          </label>
          <label>
            <input type="checkbox"  
              name="category" 
              value="non-veg"
              checked={category.includes('non-veg')}
              onChange={handleCategoryChange}
            
            /> Non-Veg
          </label>
         </div>
         </div>
       
        <br/>
        <div className="checkboxGroupBox">
         <label>Region :</label>
          <div className="checkboxGroupRow">
            <div className="checkboxRow">
              <label>
                <input 
                 type="checkbox"
                 name="region"
                 value="north-indian"
                 checked={region.includes('north-indian')}
                 onChange={handleRegionChange}
                 /> North-Indian
              </label>
              <label>
                <input 
                  type="checkbox" 
                  name="region" 
                  value="south-indian"
                  checked={region.includes('south-indian')}
                  onChange={handleRegionChange}
                 /> South-Indian
              </label>
            </div>

            <div className="checkboxRow">
              <label>
                <input 
                 type="checkbox" 
                 name="region" 
                 value="chinese"
                 checked={region.includes('chinese')}
                 onChange={handleRegionChange}
                 /> Chinese
              </label>
              <label>
                <input 
                 type="checkbox" 
                 name="region" 
                 value="bakery"
                 checked={region.includes('bakery')}
                 onChange={handleRegionChange}
                /> Bakery
              </label>
            </div>
          </div>
          </div>


         <label >Offer :</label>
        <input 
          type="text"
          value={offer}
          onChange={(e)=>setOffer(e.target.value)}
          /><br/>

         <label >Firm Image :</label>
        <input type="file" onChange={handleImageUpload} /><br/>
     
        <div className="btnSubmit">
          <button type="submit">submit</button>
        </div>

      </form>
    </div>
  )
}

export default AddFirm
