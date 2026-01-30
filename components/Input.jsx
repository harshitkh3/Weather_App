import React from 'react'
import { useState } from 'react'
import useWeather from '../context/CityDetails'
const Input = () => {
  const data= useWeather();
// console.log(data.City)
  return (
    <div>
      <input type="text" value={data.City}
        placeholder="Enter your name"
        onChange={(e) => data.setCity(e.target.value)}/>
    </div>
  )
}

export default Input
