import { useState,useEffect } from "react";
import { useParams } from "react-router";
import './Display.css'
import { useNavigate } from "react-router";



const Display = () =>{
   
   const {image_id} = useParams();
   const [ imageData , setImageData] = useState(null);
   const navigate = useNavigate();

   const handleclick=() =>{
    
    navigate(`/home`);

   }
 

   useEffect(()  =>{
   
    fetch("https://picsum.photos/v2/list")
     .then( res => res.json())
     .then( data => {
      const foundImage = data.find(img => img.id === image_id)
      setImageData(foundImage);
      console.log(foundImage)


    
     })

  },[image_id])

   if(!imageData) {

    if (!/^\d+$/.test(image_id) || parseInt(image_id) > 30) {

      navigate('/notfound');
    }
    
    return <h1 className="h1">
      Loading....
    </h1>

   }

    return <div className="display_outer">
    <div className="display_inner">
        <div className="ditem1">
         <h1>API IMAGE DETAILS</h1>
         
      </div>
      <div className="dtiem2">
        <div className="ditem4">
          <img className="dimg" src={imageData.download_url} alt="" />
        </div>
        <div >
          <h3>ID : {imageData.id}</h3>
          <h3>AUTHOR : {imageData.author}</h3>
          <h3>WIDTH : {imageData.width}</h3>
          <h3>HEIGHT : {imageData.height}</h3>
          <button onClick={handleclick} className="button"><i class="fa-solid fa-house"></i> HOME</button>
        </div>
        
      </div>
    </div>

    </div>
}

export default Display;