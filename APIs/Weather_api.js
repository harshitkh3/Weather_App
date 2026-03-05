const URL = "https://api.weatherapi.com/v1/current.json?key=18e9ffe21a224ae897355233263001"
const Weather_Data = async(city)=>{
    const response = await fetch(`${URL}&q=${city}&aqi=yes`)
    return  response.json();
}
export default Weather_Data
