
import './App.css'
import {BrowserRouter,Route,Routes,Link} from 'react-router-dom'
import Login from './Pages/Login'
import Home from './Pages/Home'
import Registration from './Pages/Registration'

function App() {
  

  return (
  
    <BrowserRouter>
    <Routes>
      <Route path='/Home' element={<Home/>} />
      <Route path='/Login' element={<Login/>} />
      <Route path='/' element={<Registration/>} />
      
    </Routes>
    </BrowserRouter>
  
  )
}

export default App
