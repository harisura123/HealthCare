import './App.css'
import Login from './component/Login'
import Register from './component/Register'
import Home from './component/Home'
import Health from './component/Health'
import Blood from './component/Blood'
import Sugar from './component/Sugar'
import Diesase from './component/Diesase'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path='/' element={<Login />}/>
        <Route path='/Reg' element={<Register />}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/health' element={<Health/>}/>
        <Route path='/sugar' element={<Sugar/>} />
        <Route path='/blood' element={<Blood/>} />
        <Route path='/D' element={<Diesase/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
