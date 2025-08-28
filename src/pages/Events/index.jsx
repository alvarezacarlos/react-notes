import React from 'react'
import Events from '../../components/Events'

const fetchData = async () => {
  const API_URL = import.meta.env.VITE_TICKETMASTER_API_URL
  const API_KEY = import.meta.env.VITE_TICKETMASTER_API_KEY
  const response = await fetch(`${API_URL}/events.json?apikey=${API_KEY}`);
  const data = await response.json()  
  console.log(data)
}

const EventList = () => {
  console.log(fetchData())
}

export default EventList