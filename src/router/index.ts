import RegAdmin from "../components/RegAdmin"
import Login from "../components/Login"
import Bot from "../components/Bot"
import EventPage from "../pages/EventPage"
import CreateEventComponent from "../components/CreateEventComponent"
import Reg from '../pages/RegistrationForm/Reg'
import EventIDPage from "../pages/EventIDPage"
import EditEventPage from "../pages/EditEventPage"
import ApplicationPage from "../pages/ApplicationPage"
import UserIDPage from "../pages/UserIDPage"
import ReservePage from "../pages/ReservePage"
import UsersList from "../pages/UsersList"

export const privateRoutes = [
    { path: '/events', element: EventPage},
    { path: '/createEvent', element: CreateEventComponent},
    { path: '/users', element: UsersList},
    { path: "/events/:id", element: EventIDPage },
    { path: "/editEvent/:id", element: EditEventPage },
    { path: "/applicationsEvent/:id", element: ApplicationPage },
    { path: "/reserveEvent/:id", element: ReservePage },
    { path: '/user/:id', element: UserIDPage}
]

export const publicRoutes = [
    { path: "/login", element: Login},
    { path: "/admin", element: RegAdmin},
    { path: "/", element: Reg},
    { path: "/boturl", element: Bot}
]

export const volonteerRoutes = [
    { path: '/events', element: EventPage},
    { path: "/events/:id", element: EventIDPage },
    { path: '/user/:id', element: UserIDPage},
]