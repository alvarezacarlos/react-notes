import {useEffect, useMemo, useRef} from 'react'
import Events from '../../components/Events'

import useEventsResults from '../../state/events-result'

const EventList = () => {
  const { data, error, isLoading, fetchEvents } = useEventsResults()
  const events = useMemo(() => data?._embedded?.events || [], [data?._embedded?.events])
  
  const fetchEventsRef = useRef()
  fetchEventsRef.current = fetchEvents

  useEffect(() => {
    console.log('fetching at useEffect')
    fetchEventsRef.current()
  }, [])


  const renderEvents = () => {
    if(isLoading){
      return <div>Loading results</div>
    }

    if (error) {
      return <div>An error has occurred</div>
    }

    if (!Object.keys(events.length > 0)) {
      return <div>There are no events</div>
    }

    return <Events events={events} />
  }

  return <div>
    {renderEvents()}
  </div>
}

export default EventList