import React,{useState} from 'react'

export default function Login() {
    const user=true
    const isVisible=true
    const name="Akshaya"
    const role="Admin"
    const[isActive,setIsActive]=useState(false);
  return (
    <div>
        <h2>Login</h2>
        {user?<p>Login succesfully...!</p>:<p>Logout successfully...!</p>}
        <h2>Content</h2>
        {isVisible&&<p>Sceret content is now visible!</p>}
        <h2>Message based on condition</h2>
        {role==="admin"?<p>Welcome, Admin {name}</p>
        :role==="member"?<p>Hi {name}, good to see you!</p>
    :<p>Hello guests...!</p>}
    <h2>Toggle Function</h2>
        <button onClick={()=>setIsActive(!isActive)}>
        {isActive?"stop":"start"}
    </button>
    {isActive
    ?<p>state:<strong>Active</strong></p>
:<p>state:<strong>inActive</strong></p>}
    </div>
  )
}       
