import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import TripDetail from './pages/TripDetail'
import Profile from './pages/Profile'
import Customer from './pages/Customer'
import Login from './pages/Login'
import OAuthCallback from './pages/OAuthCallback'
import BusList from './pages/manager/BusList'
import BusForm from './pages/manager/BusForm'
import TripForm from './pages/manager/TripForm'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'trip/:id', element: <TripDetail /> },
      { path: 'profile', element: <Profile /> },
      { path: 'customer', element: <Customer /> },
      { path: 'login', element: <Login /> },
      { path: 'login/oauth2/code/bus_ticket', element: <OAuthCallback /> },
      // Manager pages
      { path: 'manager', element: <BusList /> },
      { path: 'manager/bus/new', element: <BusForm /> },
      { path: 'manager/bus/:id', element: <BusForm /> },
      { path: 'manager/trip/new', element: <TripForm /> },
      { path: 'manager/trip/:id', element: <TripForm /> }
    ]
  }
])
