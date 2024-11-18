import { Route, Routes } from 'react-router-dom'
import { privateRoutes, publicRoutes } from '../router/index'
import { useContext } from 'react'
import { Context } from '../main'

const AppRouter = () => {
  const {store} = useContext(Context)
  return (
    store.isAuth ?
    <Routes>
        {
            privateRoutes.map(route => 
                <Route path={route.path} element={<route.element/>} key={route.path}/>
            )
        }
  </Routes> :
    <Routes>
        {
            publicRoutes.map(route => 
                <Route path={route.path} element={<route.element/>} key={route.path}/>
            )
        }
    </Routes>
  )
}

export default AppRouter