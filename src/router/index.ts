import RegAdmin from "../components/RegAdmin"
import Reg from "../components/Reg"
import Login from "../components/Login"
import Bot from "../components/Bot"
import Me from "../components/Me"
import EventPage from "../pages/EventPage"
import CreateEventComponent from "../components/CreateEventComponent"
import UserPage from "../pages/UserPage"

export const privateRoutes = [
    { path: "/user/me", element: Me},
    { path: '/events', element: EventPage},
    { path: '/createEvent', element: CreateEventComponent},
    { path: '/users', element: UserPage}
]

export const publicRoutes = [
    // { path: "/user/me", element: Me},
    { path: "/login", element: Login},
    { path: "/registration/admin", element: RegAdmin},
    { path: "/registration/participant", element: Reg},
    { path: "/boturl", element: Bot},
    // { path: '/events', element: EventPage},
    // { path: '/createEvent', element: CreateEventComponent}
]