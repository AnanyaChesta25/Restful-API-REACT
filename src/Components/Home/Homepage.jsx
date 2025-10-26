import Display from '../Display/Display';
import './Homepage.css'
import { useState,useEffect } from "react";
import { useNavigate } from 'react-router';


const Homepage =() => {

    const[ image, setImage ] = useState([]);
    const[ url_id , setUrlId ] = useState(null);
    const navigate = useNavigate();


    useEffect ( () => {
       
     const url = "https://picsum.photos/v2/list"

     fetch(url)
     .then( res => res.json())
     .then( r => {
        setImage(r)
        console.log(r)
     })
     .catch(err => console.error(err));
    } , [])

    // onmouseenter =(id) =>{

    //   console.log(id)
    //   setUrlId(id)
   
    //   // <Display />
    // }

    const handleclick = (id) =>{

      navigate(`/display/${id}`)
    }
 
    return <div >
      <div>
        <h1 className='heading'>API IMAGE LINKS</h1>
        <h6 className='heading2'>Click on the boxes for the details</h6>
      </div>
      <div className='outerdiv'>
       {
        image.map( i => <div  className='urls' onClick={() =>handleclick(i.id)}>
         
         <div className='urls1' >
          <i class="fa-solid fa-images"></i>
          <p>ID : {i.id}</p>
         </div>
        <div className='urls2' >
             <i class="fa-solid fa-link"></i>
          <p> {i.download_url}</p>
          </div>
      

        </div>
        )
       }
      </div>
      

    </div>
}

export default Homepage;