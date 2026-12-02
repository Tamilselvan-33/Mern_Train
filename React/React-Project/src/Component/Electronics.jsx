import React from 'react'
import Mobile from './Mobile.jsx'

function Electronics(props) {
  return (
    <>
      <h2>Welcome to Electronics</h2>

      <button className='' onClick = {() => props.sendDataHere("Hello i am sending this data from Electronics")}>Saran Send Data</button>
      {/* <Mobile /> */}
    </>
  )
}

export default Electronics
