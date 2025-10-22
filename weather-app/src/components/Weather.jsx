import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
import cloud_icon from '../assets/cloud.png'
import drizzle_icon from '../assets/drizzle.png'
import humidity_icon from '../assets/humidity.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'
import clearnight_icon from '../assets/clearnight.png'
import cloudnight_icon from '../assets/cloudnight.png'
import drizzlenight_icon from '../assets/drizzlenight.png'
import rainnight_icon from '../assets/rainnight.png'

const Weather = () => {
  const inputRef = useRef()

  const [loading, setLoading] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [displayedData, setDisplayedData] = useState(null)
  const [displayIcon, setDisplayIcon] = useState(clear_icon)
  const [displayIconName, setDisplayIconName] = useState(null)

  const [nextData, setNextData] = useState(null)
  const [nextIcon, setNextIcon] = useState(null)
  const [nextIconName, setNextIconName] = useState(null)

  const allIcons = {
    "01d": clear_icon,
    "01n": clearnight_icon,
    "02d": cloud_icon,
    "02n": cloudnight_icon,
    "03d": cloud_icon,
    "03n": cloudnight_icon,
    "04d": drizzle_icon,
    "04n": drizzlenight_icon,
    "09d": rain_icon,
    "09n": rainnight_icon,
    "10d": rain_icon,
    "10n": rainnight_icon,
    "13d": snow_icon,
    // For night snow you can add a moon snow icon if available, otherwise use snow_icon
    "13n": snow_icon,
  }

  const isDaytime = (iconCode) => iconCode && iconCode.endsWith('d')

  const updateDisplayedData = (data, iconCode) => {
    const icon = allIcons[iconCode] || clear_icon
    setNextData(data)
    setNextIcon(icon)
    setNextIconName(iconCode)
    setIsTransitioning(true)

    setTimeout(() => {
      setDisplayedData(data)
      setDisplayIcon(icon)
      setDisplayIconName(iconCode)
      setIsTransitioning(false)
    }, 700)
  }

  const search = async (city) => {
    if (city.trim() === "") {
      alert("Enter City Name")
      return
    }
    setLoading(true)
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        setLoading(false)
        return
      }

      const iconCode = data.weather[0].icon
      const weatherStats = {
        humidity: data.main.humidity,
        windSpeed: (data.wind.speed * 3.6).toFixed(1),
        temperature: Math.floor(data.main.temp),
        location: data.name,
      }
      updateDisplayedData(weatherStats, iconCode)
      inputRef.current.value = ''
    } catch (error) {
      console.error("Error in fetching weather data")
    }
    setLoading(false)
  }

  const searchByCoords = async (lat, lon) => {
    setLoading(true)
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        setLoading(false)
        return
      }

      const iconCode = data.weather[0].icon
      const weatherStats = {
        humidity: data.main.humidity,
        windSpeed: (data.wind.speed * 3.6).toFixed(1),
        temperature: Math.floor(data.main.temp),
        location: data.name,
      }
      updateDisplayedData(weatherStats, iconCode)
      inputRef.current.value = ''
    } catch (error) {
      console.error("Error in fetching weather data for current location")
    }
    setLoading(false)
  }

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          searchByCoords(latitude, longitude)
        },
        (error) => {
          console.warn("Geolocation not allowed or failed, fallback to New York")
          search("New York")
        },
        { enableHighAccuracy: true }
      )
    } else {
      search("New York")
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    search(inputRef.current.value)
  }

  const weatherClass = displayedData && isDaytime(displayIconName) ? "weather day" : "weather night"

  return (
    <div className={weatherClass}>
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search"
          aria-label="City name"
        />
        <button type="submit" aria-label="Search">
          <img src={search_icon} alt="search" />
        </button>
      </form>

      {loading && <p>Loading...</p>}

      <div className={`weather-content ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
        {displayedData && (
          <>
            <div className="weather-icon-location">
              <div className="weather-icon-container">
                <img
                  src={displayIcon}
                  alt="weather icon"
                  className={isTransitioning ? "fade-out" : "fade-in"}
                />
              </div>
              <p className="location">{displayedData.location}</p>
            </div>
            <div className="weather-data">
              <div className="col">
                <img src={humidity_icon} alt="humidity" />
                <div>
                  <p>{displayedData.humidity}%</p>
                  <span>Humidity</span>
                </div>
              </div>
              <div className="col">
                <img src={wind_icon} alt="wind speed" />
                <div>
                  <p>{displayedData.windSpeed} Km/h</p>
                  <span>Wind Speed</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Weather
