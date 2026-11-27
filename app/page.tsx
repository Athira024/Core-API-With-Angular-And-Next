'use client'
//for navigation(routing) between pages programatically
import { useRouter } from "next/navigation"
//store and update data(state) inside a component
import { useState } from "react"
//createUser function from api.ts
import { createUser } from "./lib/api"

export default function Home(){
const router=useRouter()
const[userData,setUserData]=useState({
  name:'',
  age:0,
  addr:'',
  email:'',
  uname:'',
  password:''
})

//creating state to store a file(for example,from a file input).
//selectedFile: current value(the file you selected)
//setSelectedFile(...):function to change it
//Initial value is null because at the beginning no file is selected.
//prev is the previous state object
//...prev is used to copy all existing properties of the state object in userData.

const[selectedFile,setSelectedFile]=useState<File | null>(null)
const[regResponse,setRegresponse]=useState('')

const handleInputChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
  const{name,value}=e.target    
  setUserData(prev=>({
    ...prev,
    [name]:name==='age'?parseInt(value)||0:value
  }))   // === check value with type
}

const handleFileChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
  if(e.target.files && e.target.files[0]){
    setSelectedFile(e.target.files[0])
  }
}

//e.preventDefault() prevents the browsers default action for an event
//In form submmission, it stops the page from reloading or no page refresh
const handleSubmit=async(e:React.SubmitEvent)=>{
  e.preventDefault()
  setRegresponse('')
  if(!selectedFile){
    setRegresponse('Please select a profile photo')
    return
  }
  try{
    const response=await createUser(userData,selectedFile)
    setRegresponse(response.message || 'User registered successfully!')
    //Clear form after successful registration
    setTimeout(()=>{
      setUserData({
        name:'',
        age:0,
        addr:'',
        email:'',
        uname:'',
        password:''
      })
      setSelectedFile(null)
      setRegresponse('')
    },3000)
  }catch(error:any){
    setRegresponse(error.message || 'Registration failed...Please try again!')
  }
}

return(
  <div className="container">
    <h2>Register</h2>
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input type="text" id="name" name="name" value={userData.name} onChange={handleInputChange} required placeholder="Enter your name"/>
<br></br>
      <label htmlFor="age">Age</label>
      <input type="number" id="age" name="age" value={userData.age ||''} onChange={handleInputChange} required placeholder="Age" min="18" max="80"/>
<br></br>
      <label htmlFor="addr">Address</label>
      <input type="text" id="addr" name="addr" value={userData.addr} onChange={handleInputChange} required placeholder="Enter your address"/>
    <br></br>
      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" value={userData.email} onChange={handleInputChange} required placeholder="Enter your email"/>
    <br></br>
      <label htmlFor="profileph">Profile Photo</label>
      <input type="file" id="profileph" onChange={handleFileChange} accept="image/*"/>
    <br></br>
     <label htmlFor="uname">Username</label>
      <input type="text" id="uname" name="uname" value={userData.uname} onChange={handleInputChange} required placeholder="Enter your Username"/>
    <br></br>
     <label htmlFor="pwd">Password</label>
      <input type="password" id="pwd" name="password" value={userData.password} onChange={handleInputChange} required placeholder="Enter your password"/>
    <br></br>
    <button type="submit">Register</button>
    <br></br>
    {regResponse && (
      <label className={regResponse.includes('success')?'text-success':'text-danger'}>
        {regResponse}
      </label>
    )}
    </form>
  </div>
);
}