import React from 'react'

export default function List() {
     const Data =[
                   {id:1, name: "Akshaya", role:"Admin", status:"active"},
                   {id:2, name: "jijendiraprasathu", role:"user", status:"inactive"},
                   {id:3, name: "mathi", role:"user", status:"active"}
       ];
  return (
    <div>
      <ul className='info'>
        {Data.map(({ id, name, role, status }) => (
    <li key={id}>
      <span><span className="label">Name:</span> {name}</span>
      <span><span className="label">Role:</span> {role}</span>
      <span><span className="label">Status:</span> <span className={`status-${status}`}>{status}</span></span>
    </li>
))}
      </ul>
    </div>
  )
}
