import React from 'react'
import Electronics from './Electronics.jsx'

function recieveData(data){
    console.log("If this function is called then it means data is sent from Electronics to Flipkart");
    console.log("Data from Electronics:", data);
}

function Flipkart() {
  return (
    <>
        <h2>welcom to Flipkart</h2>
        <Electronics sendDataHere = {recieveData} />
    </>
  )
}

export default Flipkart
