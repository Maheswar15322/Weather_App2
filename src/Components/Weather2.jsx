import React, { useEffect, useRef, useState } from 'react'
import './Weather2.css'
import clear_icon from '../assets/clear.png'
import cloud_icon from '../assets/cloud.png'
import drizzle_icon from '../assets/drizzle.png'
import humidity_icon from '../assets/humidity.png'
import rain_icon from '../assets/rain.png'
import search_icon from '../assets/search.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'


const Weather2 = () => {
    const [weatherData, setweatherData] = useState(false)
    const [Loading, setLoading] = useState(false)
    const [time, setTime] = useState(new Date())
    const inputRef = useRef()

    const allIcons = {
                "01d":clear_icon,
                "01n":clear_icon,
                "02d":cloud_icon,
                "02n":cloud_icon,
                "03d":cloud_icon,
                "03n":cloud_icon,
                "04d":drizzle_icon,
                "04n":drizzle_icon,
                "09d":rain_icon,
                "09n":rain_icon,
                "10d":rain_icon,
                "10n":rain_icon,
                "13d":snow_icon,
                "13n":snow_icon,
    }

    const search = async(city) =>{

        if(city === ""){
            alert("Enter city name")
            return
        }
        try{
            setLoading(true)
            const api_key = "1e2ac1b4237fba8bf72962f35b76dd58"
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}` 

            const response =await fetch(url)
            const data = await response.json()

            if(!response.ok){
                alert(data.message)
                return
            }

            console.log(data)
            const icon = allIcons[data.weather[0].icon] || clear_icon
            setweatherData({
                humidity:data.main.humidity,
                temp:Math.floor(data.main.temp),
                location:data.name,
                windSpeed:data.wind.speed,
                icon:icon
            })
        } catch (error){
            setweatherData(false)
            console.error("Error fetching weather data")
        } finally{
            setLoading(false)
        }
    }
    useEffect(() =>{
        search('Bankura')
    },[])


    useEffect(() =>{
        const intervalId = setInterval(() => {
            setTime(new Date())
        }, 1000)

        return () => clearInterval(intervalId)
    },[])


  return (
    <div>
      <div className="weather2">

        <div className="search-bar">
            <input ref={inputRef} type="text" placeholder='Search....' onKeyDown={(e)=>{
                if(e.key === "Enter"){
                    search(inputRef.current.value)       
                }
            }}/>
            <img src={search_icon} alt="" onClick={()=> search(inputRef.current.value)} />
        </div>

            {Loading ?  (
                <div className='spinner'></div>
            ):(
      <>
        <p className='date'>{time.toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })}
        </p>

        <p className='time'>{time.toLocaleTimeString()}</p>          
        <img src={weatherData.icon} alt="" className='img-icon'/>
        <p className='tempreture'>{weatherData.temp} °c</p>
        <span className='location'>{weatherData.location}</span>

    </>
        )}

        <div className="weather-data">

            <div className="col">
                <img src={humidity_icon} alt="" />
                <p>{weatherData.humidity} %</p>
                <span>humidity</span>
            </div>

            <div className="col">
                <img src={wind_icon} alt="" />
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind speed</span>
            </div>

        </div>
      </div>
    </div>
  )
}

export default Weather2
