
import './App.css'
import LoadData from './pages/LoadData'
import { Route, Routes } from 'react-router'
import Qustien from './pages/Qustien'
function App() {

  return (
    <>
     <Routes>
        <Route path='/' element={<LoadData/>}></Route>
        <Route path='/qustien' element={<Qustien/>}></Route>
      </Routes>
    </>
  )
}

export default App
