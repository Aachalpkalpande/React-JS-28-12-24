import React, { use, useEffect, useRef, useState } from 'react'

export default function DemoUseRef() {
   
  /*
    const[name,setName]=useState("aachal");
    const [count , setCount]= useState(0);
    useEffect(()=>{
        setCount(count=>0) //(count+1) (count-1) (count)
    })

  return (
    <div>
      <input type='text'
      value={name}
      onChange={()=>setName(e.target.value)}/>
      <p> {name} </p>
      <p>{count}</p>
    </div>
  )
}
  */

//not re randering

const[name,setName]=useState(); //("aachal")
    const count=useRef(1) ; //count={current:0} : useRef(0)

    useEffect(()=>{
       count.current+=1;             // count=cont.currnt.1
    })

  return (
    <div>
      <input type='text'
      value={name}
      onChange={(e)=>setName(e.target.value)}/>
      <p> {name} </p>
      <p>{count.current}</p>
    </div>
  )
}

