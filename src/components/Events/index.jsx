import React from "react";
import EventItem from './components/EventItem'

import './Events.css'

const Events = ({ events }) => {
  return <div className="events-list">
    {
      events.map(event => (
        <EventItem key={event.id} event={event}/>
      ))
    }
  </div>;
};

export default Events;
