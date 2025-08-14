import React from 'react'
import { useState } from 'react'

import eventsJSON from '../../data/events.json'
import Events from '../../components/Events'

const EventList = () => {

  const [data] = useState(eventsJSON)
  const { _embedded: { events }} = data

  return (
    <div>
      Events List
      <Events events={events}/>
    </div>
  )
}

export default EventList