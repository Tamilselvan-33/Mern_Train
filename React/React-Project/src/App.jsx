
// import Home from './Home.jsx'
// import './App.css'

// import Counter from './Hooks/UseState/Counter.jsx'


// function App() {


//   return (
//     <>
//       <Counter />
//       <Score />
//     </> 
//   )
// }
// export default App;

import React from 'react'
import './App.css'
import Counter from './Hooks/UseState/Counter.jsx'
import Score from './Hooks/UseState/Score.jsx'
import Flipkart from './Component/Flipkart.jsx'
import { MobileContext } from './Component/MobileContext.js'
import User from './Hooks/UseEffect/User.jsx'
import FetchApi from './Component/FetchApi.jsx'
import Registration from './Component/Registration.jsx'
import {BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'
import Navbar from './Component/Navbar.jsx'
function App() {

  const mobiles  = ["IQOO Z9 5G" , "OnePlus Nord 3 5G" , "Samsung Galaxy S23 FE 5G" , "Realme GT Neo 6 5G" , "iPhone 15 Pro Max" , "Vivo V29 5G" , "Redmi Note 13 Pro+ 5G" , "Motorola Edge 40 Fusion" , "Oppo Reno 11 Pro+ 5G" , "Nothing Phone (2)"];
  return (
    <>
      <div>
        <h1 className="text-center bold">Welcome to App Component</h1>
      </div>

      <div>
        {/* <Flipkart obj = {mobile}/> */}
      </div>


      {/* Prop Drilling -> useContext Hook */}

      <MobileContext.Provider value={mobiles}>
        <Flipkart />
      </MobileContext.Provider>

      {/* <div>
        <Registration />
      </div> */}

      {/* <User />
      <FetchApi/> */}


      {/* <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </BrowserRouter> */}

    </>
  );
}

export default App;