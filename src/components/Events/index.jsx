import React from "react";
import EventItem from './components/EventItem'

const Events = ({ events }) => {
  return <div>
    {
      events.map(event => (
        <EventItem key={event.id} event={event}/>
      ))
    }
  </div>;
};

export default Events;
