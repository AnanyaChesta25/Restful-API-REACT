
import { useParams } from "react-router";

const DynamicPage = () =>{

    const { product_id } = useParams();
    

    return <div>
       <h1> This is the Dynamic Page.</h1><br />
       <h2>the product id selected is: {product_id}</h2>
    </div>
}

export default DynamicPage;