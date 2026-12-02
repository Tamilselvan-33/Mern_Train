// import React from 'react'

// function Mobile(props) {
//   console.log("Mobile Props:", props);
//   return (
//     <>
//         <h2>Welcome to Mobile</h2>
//         <h3>Mobile Name: {props.obj}</h3>
//     </>
//   )
// }

// export default Mobile




import React from 'react'
import { useContext } from 'react'
import {MobileContext} from './MobileContext.js'
function Mobile() {

    const mobile = useContext(MobileContext);
    console.log("Mobile Context Value:", mobile);

  return (
    <>
        <h2>Welcome to Mobile</h2>
        <div>
            {
                mobile.map((item, index) => (
                    <h2 key={index}>Mobile Name: {item}</h2>
                ))
            }
        </div>
    </>
  )
}

export default Mobile