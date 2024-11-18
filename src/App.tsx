/* eslint-disable react-refresh/only-export-components */
// import RegAdmin from "./components/RegAdmin"
import { useContext, useEffect } from "react"
// import Login from "./components/Login"
import { Context } from "./main"
import NavBar from "./components/NavBar"
import AppRouter from "./components/AppRouter"
import { BrowserRouter } from "react-router-dom"
import { observer } from "mobx-react-lite"
import Menu from "./components/Menu"
// import Reg from "./components/Reg"

function App() {
  const {store} = useContext(Context)
  console.log(store.isAuth)
  
  useEffect(() => {
    if (localStorage.getItem('token')) {
      store.checkAuth()
    }
  }, [store])
  return (
    <BrowserRouter>
    {store.isAuth ? <Menu/> : <NavBar/>}
     <AppRouter/>
     </BrowserRouter>
  )
}

export default observer(App)
