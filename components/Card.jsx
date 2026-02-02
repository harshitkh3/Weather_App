import React from 'react'
import useWeather from '../context/CityDetails'
import weatherIcon from '../resources/weather_icon.jpg'
import New_logo from '../resources/New_logo (2).png'
const Card = () => {
    const data = useWeather()
  return (
    <div className='main-card'>
       <img src={data?.Weather?.current?.condition?.icon || New_logo} alt={data.Weather?.current?.condition?.text || "Weather_app"} /> 
      <h2>{data.Weather==null ?"":data.Weather.current.temp_c + "°C"}</h2>
      <h4>{data.Weather==null ?"":data.Weather.location.name}</h4>
      <h5>{data.Weather==null ?"":data.Weather.location.region}</h5>
      
    </div>
  )
}

export default Card
