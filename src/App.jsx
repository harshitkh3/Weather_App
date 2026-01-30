import { useState,useEffect } from 'react'
import Button from '../components/Button_new'
import Card from '../components/Card'
import './App.css'
import Input from '../components/Input'
import useWeather from '../context/CityDetails'
function App() {
  const [wa, setwa] = useState(null)
const data = useWeather();
console.log(data)
  return (
    <>
    <Card/>
    <Button value="Search" onClick={data.fetchdata}/>
     <Input/>
      <Button value="Refresh" onClick={data.fetchdata}/>
    </>
  )
}

export default App
