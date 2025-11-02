import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, parsePath, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home'
import OurStory from './Components/Ourstory/Ourstory'
import Career from './Components/Career/Career'
import ProductDetails from './Components/ProductDetails/ProductDetails' 
import Privacypolicy from './Components/Privacypolicy/Privacypolicy'
import Termsconditions from './Components/Termsconditions/Termsconditions'
import Returnrefundpolicy from './Components/Returnrefundpolicy/Returnrefundpolicy'
import Login from './Components/Login/Login'
import Signup from './Components/Signup/Signup'
import ForgotPassword from './Components/ForgotPassword/ForgotPassword'
import Cart from './Components/Cart/Cart'
import NotFound from './Components/NotFound/NotFound'
import AllProducts from './Components/AllProducts/AllProducts'
import WishList from './Components/WishList/WishList'
function App() {
  
  let rout = createBrowserRouter([{
    path:'',element:<Layout></Layout>,children:[
      {index:true,element:<Home></Home>},
      {path:'home',element:<Home></Home>},
      {path:'ourstory',element:<OurStory></OurStory>},
      {path:'productdetails',element:<ProductDetails></ProductDetails>},
      {path:'AllProducts',element:<AllProducts></AllProducts>},
      {path:'Career',element:<Career></Career>},
      {path:'PrivacyPolicy',element:<Privacypolicy></Privacypolicy>},
      {path:'Termsconditions',element:<Termsconditions></Termsconditions>},
      {path:'Returnrefundpolicy',element:<Returnrefundpolicy></Returnrefundpolicy>},
      {path:'Login',element:<Login></Login>},
      {path:'Signup',element:<Signup></Signup>},
      {path:'ForgotPassword',element:<ForgotPassword></ForgotPassword>},
      {path:'Cart',element:<Cart></Cart>},
      {path:'wishlist',element:<WishList></WishList>},
      {path:'*',element:<NotFound></NotFound>}
    ]
  }])

  return (
    <>  
       <RouterProvider router={rout}/>
    </>
  )
}
export default App
