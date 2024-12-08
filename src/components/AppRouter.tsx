import { Navigate, Route, Routes } from 'react-router-dom'
import { privateRoutes, publicRoutes, volonteerRoutes } from '../router/index'
import { useContext } from 'react'
import { Context } from '../main'

const AppRouter = () => {
  const {store} = useContext(Context)
  return (
    !store.isAuth ?
    <Routes>
        {
            publicRoutes.map(route => 
                <Route path={route.path} element={<route.element/>} key={route.path}/>
            )
        }
        <Route path="/*" element={<Navigate to="/" replace />}/>
    </Routes> : store.user == 'admin' ?
    <Routes>
        {
            privateRoutes.map(route => 
                <Route path={route.path} element={<route.element/>} key={route.path}/>
            )
        }
        <Route path="/*" element={<Navigate to="/events" replace />}/>
  </Routes> :
    <Routes>
        {
            volonteerRoutes.map(route => 
                <Route path={route.path} element={<route.element/>} key={route.path}/>    
            )
        }
        
    </Routes>
  )
}

export default AppRouter