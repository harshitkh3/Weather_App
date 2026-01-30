import React from 'react'
import { useState } from 'react'
const Input = () => {
    const [Inputdata,setInput]=useState()
  return (
    <div>
      <input type="text" value={Inputdata}
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}/>
    </div>
  )
}

export default Input
