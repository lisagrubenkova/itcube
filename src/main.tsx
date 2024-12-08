import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { Provider } from './components/ui/provider.tsx'
import Store from './store/store.ts'

interface State {
  store: Store
}

const store = new Store();

export const Context = createContext<State>({
  store
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Context.Provider value={{
    store
  }}>
    <Provider enableSystem={false}>
    <App />
    </Provider>
    </Context.Provider>
  </StrictMode>
  ,
)
