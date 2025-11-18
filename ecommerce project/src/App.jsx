import { Routes ,Route} from 'react-router'
import { HomePage } from './pages/HomePage'
import { CheckOutPages } from './pages/CheckOutPages'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'

import './App.css'

function App() {


  return (
    <Routes>
      <Route index element={<HomePage /> } />
      <Route path='checkout' element={<CheckOutPages />} />
      <Route path='orders' element={<OrdersPage />} />
      <Route path='tracking' element={<TrackingPage />} />
    </Routes>
  )
}

export default App
  