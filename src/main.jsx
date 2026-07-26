import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux' 
import { store } from './redux/store.js'
import { ToastProvider } from './hooks/useToast.jsx'
import './index.css'
import AppRoutes from './Routes/AppRoutes.jsx'

// The Provider makes the Redux store available to every component in the
// tree via useSelector/useDispatch, without prop-drilling it down manually.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ToastProvider>
        <AppRoutes/>
      </ToastProvider>
    </Provider>
  </React.StrictMode>
)
