import { Button } from 'bootstrap';
import React, { useState } from 'react'



    function useToggle(intialValue=false){
        const[value, setValue]=useState(intialValue);
        const toggle=()=>{
            setValue(previousValue=>!previousValue)
        }

        return [value, toggle];
    }


export default function DemoCustomeHook() {
  const [isToggle, toggle]=  useToggle()
  return (
    <div >
      <h2 > {isToggle   ? `The toggle is ON` : `The toggle is OFF`}</h2>
      <button onClick={toggle} > Toggle </button>
    </div>
  )
}
