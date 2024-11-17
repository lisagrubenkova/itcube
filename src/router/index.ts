import RegAdmin from "../components/RegAdmin"
import Reg from "../components/Reg"
import Login from "../components/Login"
import Bot from "../components/Bot"
import Me from "../components/Me"

export const privateRoutes = [
    { path: "/user/me", element: Me}
]

export const publicRoutes = [
    { path: "/user/login", element: Login},
    { path: "/user/registration/admin", element: RegAdmin},
    { path: "/user/registration/participant", element: Reg},
    { path: "/boturl", element: Bot}
]