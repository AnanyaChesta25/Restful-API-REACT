import './Error.css'
import { useNavigate } from 'react-router'

const Error = () =>{

    const navigate = useNavigate();
    
    const handleclick = ()=> {

        navigate(`/home`);
    }

    return <div className='error_outer'>
        <div className='error_div1'>
          <i class="fa-regular fa-face-sad-cry"></i>
        
        </div>
        <div className='error_div2'>
            404 
        </div>
        <div className='error_div3'>
           PAGE NOT FOUND
        </div>
       <div>
         <button onClick={handleclick} className="error_button"><i class="fa-solid fa-house"></i> GO TO HOME</button>
       </div>
    </div>
}
export default Error