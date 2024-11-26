import EventService from '../services/EventService'
import { useParams } from 'react-router-dom'

const EditEventPage = () => {
    const params = useParams()
    async function getEvent() {
        const response = await EventService.getEvent(String(params.id))
        console.log(response.data.events.name)
    }

    getEvent()
  return (
    <div>EditEventPage</div>
  )
}

export default EditEventPage