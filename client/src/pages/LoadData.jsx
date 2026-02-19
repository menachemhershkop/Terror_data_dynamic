import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { NavLink, Route } from 'react-router';


function LoadData(props) {

    // const [data, setData] = useState([]);
    const [error, setError] = useState(false);
    const [load, setLoading] = useState('');
    const [filter, setFilter] = useState(false)
    const [text, setText] = useState('')
    const [gNumber, setGnumber] = useState()
    const [lNumber, setLnumber] = useState()
    // useEffect(() => {
    //     fetch('http://localhost:8000/data')
    //     .then((response) => {
    //         if (!response.ok) {
    //         throw new Error('Network response was not ok');
    //     }
    //         return response.json();
    //     })
    //         .then((data) => {
    //         setData(data);
    //         setLoading(false);
    //         })
    //         .catch((error) => {
    //         setError(error);
    //         setLoading(false);
    //     });
    // }, []);

    
  return (
    <div>
      <div className='filter'>
        <form action=""></form>
          <label htmlFor="">city/contry <br />
          <input type="text" onChange={(e)=>{setText(e.target.value)}}/></label>
          <label htmlFor="">Greater than <br />
          <input type="number" onChange={(e)=>{setGnumber(e.target.value)}}/></label>
          <label htmlFor="">Less than <br />
          <input type="number" onChange={(e)=>{setLnumber(e.target.value)}}/></label>
          <button onClick={()=>{setFilter(true)}}>Search</button>
      </div>
         <table className="terror-table">
            <thead>
              <tr>
                <th>eventid</th>
                <th>iyear</th>
                <th>country_txt</th>
                <th>region_txt</th>
                <th>city</th>
                <th>summary</th>
                <th>attacktype1_txt</th>
                <th>targtype1_txt</th>
                <th>targsubtype1_txt</th>
                <th>corp1</th>
                <th>target1</th>
                <th>motive</th>
              </tr>
            </thead>
      {!filter&&
            <tbody>
              {props.list.map((c) => (
                <tr key={c.evevtid}>
                <td>{c.eventid}</td>
                <td>{c.iyear}</td>
                <td>{c.country_txt}</td>
                <td>{c.region_txt}</td>
                <td>{c.city}</td>
                <td>{c.summary}</td>
                <td>{c.attacktype1_txt}</td>
                <td>{c.targtype1_txt}</td>
                <td>{c.targsubtype1_txt}</td>
                <td>{c.corp1}</td>
                <td>{c.target1}</td>
                <td>{c.motive}</td>
                </tr>
              ))}
            </tbody>
}
{filter&& <tbody>{data.filter((e)=> (e.city ==text || e.country_txt == text) && e.iyear >gNumber && e.iyear< lNumber).map((c) => (
                <tr key={c.evevtid}>
                <td>{c.eventid}</td>
                <td>{c.iyear}</td>
                <td>{c.country_txt}</td>
                <td>{c.region_txt}</td>
                <td>{c.city}</td>
                <td>{c.summary}</td>
                <td>{c.attacktype1_txt}</td>
                <td>{c.targtype1_txt}</td>
                <td>{c.targsubtype1_txt}</td>
                <td>{c.corp1}</td>
                <td>{c.target1}</td>
                <td>{c.motive}</td>
                </tr>
              ))}
            </tbody>}
          </table>
          <NavLink to='/qustien'>Quize</NavLink>
    </div>
  )
}

export default LoadData

