import { BrowserRouter,
         Route ,
         Routes
      } from "react-router"
import Homepage from "./Components/Home/Homepage"
import Profile from "./Pages/Profile"
import Enquiry from "./Pages/Enquiry"
import DynamicPage from "./Pages/DynamicPage"
import Display from "./Components/Display/Display"
import { useState } from "react"
import Error from "./Components/Error/Error"

function App() {

   
  return (
    <>
       <BrowserRouter>
        <Routes>

          <Route 
            path="/*" 
            element={<Error />}
             />

          <Route 
            path="/notfound" 
            element={<Error />}
             />   


          <Route 
            path='/home'
            element={<Homepage />} 
            />

          <Route 
            path='/Display/:image_id' 
            element={ < Display />} 
            />
         
          <Route
             path='/profile'
             element={<Profile color="blue" />}
             />

          <Route 
            path='/enquiry' 
            element={<Enquiry color="red"/>}
             />
          
          <Route
             path='/dynamic/:product_id' 
             element={<DynamicPage />} 
             />

        </Routes>
       </BrowserRouter> 

    </>
  )
}

export default App
