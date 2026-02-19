import './App.css'
import LoadData from './pages/LoadData'
import { Route, Routes } from 'react-router'
import Qustien from './pages/Qustien'
import { useEffect, useState } from 'react';
function App() {
   const [data, setData] = useState([]);
      useEffect(() => {
          fetch('http://localhost:8000/data')
          .then((response) => {
              if (!response.ok) {
              throw new Error('Network response was not ok');
          }
              return response.json();
          })
              .then((data) => {
              setData(data);
              setLoading(false);
              })
              .catch((error) => {
              setError(error);
              setLoading(false);
          });
      }, []);
      return (
        <>
        {console.log(132)}
     <Routes>
        <Route path='/' element={<LoadData  list={data}/>}></Route>
        <Route path='/qustien' element={<Qustien list={data}/>}></Route>
      </Routes>
    </>
  )
}

export default App
