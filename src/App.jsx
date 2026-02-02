import { useState,useEffect } from 'react'
import Button from '../components/Button_new'
import Card from '../components/Card'
import './App.css'
import Input from '../components/Input'
import useWeather from '../context/CityDetails'
import LocationOnce from '../components/Get_location'
function App() {
  const [isDetecting, setIsDetecting] = useState(false);
const data = useWeather();
console.log(data)


  return (
    <>
    <h1>Weather</h1>
    <div className="all-comp">
    <Card/>
    <Button value="Search" onClick={data.City && data.fetchdata}/>
    <div className="ip-detect">
     <Input/>
      {data.Weather==null?"":<Button value="Home"onClick={()=>{data.setWeather(null);data.setFetch(false)}}  />}
        {data.isFetched===false?<Button  value={isDetecting ? "Detecting" : "Detect my Location"} onClick={()=>{
        setIsDetecting(true);
        data.fetchLocation();
        setTimeout(() => setIsDetecting(false), 4000);
        }}/>:""}
        </div>
       
      </div>
    </>
  )
}

export default App
