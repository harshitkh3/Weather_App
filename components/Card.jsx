import React from 'react'
import useWeather from '../context/CityDetails'
const Card = () => {
    const data = useWeather()
  return (
    <div>
       <img src={data?.Weather?.current?.condition?.icon} alt={data.Weather?.current?.condition?.text} /> 
      <h2>{data.Weather==null ?"":data.Weather.current.temp_c }&deg;C.</h2>
      <h5>{data.Weather==null ?"":data.Weather.location.region}</h5>
    </div>
  )
}

export default Card
