import React, { createContext } from "react";
import { useContext, useState } from "react";
import Weather_Data from '../APIs/Weather_api'
const CityContext = createContext(null)
const useWeather = () => {
    return useContext(CityContext)
}
export const DataProvider = (props) => {
    const [City, setCity] = useState(null)
    const [Weather, setWeather] = useState(null)
    const[isFetched,setFetch]=useState(false)
    const fetchdata = async () => {
        try {
            const wth_data = await Weather_Data(City)
            setWeather(wth_data)
        } catch (e) {
            console.error(e)
        }
    }

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) =>{
            const wth_data = await Weather_Data(`${pos.coords.latitude},${pos.coords.longitude}`)
            setWeather(wth_data)
            setFetch(true)
        } 
    );
  };


    return (
        <CityContext.Provider value={{ City, setCity, Weather, fetchdata,setWeather,fetchLocation, setFetch, isFetched }}>
            {props.children}
        </CityContext.Provider>
    )
}
export default useWeather