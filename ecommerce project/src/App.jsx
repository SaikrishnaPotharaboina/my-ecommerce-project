import { Routes ,Route} from 'react-router'
import { HomePage } from './pages/HomePage'
import { CheckOutPages } from './pages/CheckOutPages'

import './App.css'

function App() {


  return (
    <Routes>
    <Route index element={<HomePage /> } />
    <Route path='checkout' element={<CheckOutPages />} />
    </Routes>
  )
}

export default App
