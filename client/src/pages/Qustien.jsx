import React, { useState } from 'react'
import { NavLink } from 'react-router';

function Qustien(props) {
  const [score, setScore] =useState();
  const [answer, setAnswer] = useState();
  async function addScore(){
    const sendScore =await fetch('http://localhost:8000/score',{
      method:'POST',
      headers:{
         "Content-Type": "application/json",
      },
       body: JSON.stringify({ score: 1 }),
    })
    setScore(sendScore)
  }
  const qusiz = props.list
  
  
  return (
    <div className='Q'>
      <h1>currnt score: {score}</h1>
    {qusiz.map((q)=>( 
      <div>
      <p>When {q.country_txt} and {q.iyear} what is attack type?</p>
      <input type="text" onChange={(e)=> {setAnswer(e.target.value)}}/>
      <button onClick={(e)=>{ if (answer == q.attacktype1_txt){addScore()}}}>Sent answer</button>
      </div>
    )
    )}
      <NavLink to='/'>Main table</NavLink>
    </div>
  )
}

export default Qustien
