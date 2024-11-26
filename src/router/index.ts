import RegAdmin from "../components/RegAdmin"
import Login from "../components/Login"
import Bot from "../components/Bot"
import EventPage from "../pages/EventPage"
import CreateEventComponent from "../components/CreateEventComponent"
import UserPage from "../pages/UserPage"
import Registration from "../pages/RegistrationForm/Registration"
import EventIDPage from "../pages/EventIDPage"
import EditEventPage from "../pages/EditEventPage"

export const privateRoutes = [
    { path: '/events', element: EventPage},
    { path: '/createEvent', element: CreateEventComponent},
    { path: '/users', element: UserPage},
    { path: "/events/:id", element: EventIDPage },
    { path: "/editEvent/:id", element: EditEventPage }
]

export const publicRoutes = [
    { path: "/login", element: Login},
    { path: "/registration/admin", element: RegAdmin},
    { path: "/registration/participant", element: Registration},
    { path: "/boturl", element: Bot}
]