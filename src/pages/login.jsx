import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function login(){

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  function login() {

    axios.post(import.meta.env.VITE_API_URL +"/users/login", 
      {
        email : email,
        password : password
      }).then(
        (response)=> {
          
          console.log(response)
          toast.success("Logged in successfully")
          if(response.data.role == "admin"){

            navigate('/admin/')

          }else {
            navigate('/')
          }
        }
      ).catch(
        (error)=> {
          console.log(error)
          toast.error("Login failed")
        }
      )
  }

  return (
    <div className="w-full h-full bg-[url('/background2.jpg')] bg-cover no-repeat bg-center flex items-center justify-centers">
      <div className="w-[50%] h-full flex justify-center items-center">

        <img src="logo.png" className="w-[600px] object-cover"/>
        
      </div>
      <div className="w-[50%] h-full flex items-center justify-center">

        <div className="backdrop-blur-md w-[400px] h-[550px] rounded-3xl flex flex-col items-center justify-center shadow-2xl">
          <h1 className="w-[90] text-center text-secondary font-bold text-3xl mb-5">Login</h1>

          <input type="email" placeholder="Email" onChange={
            (e) => {
              setEmail(e.target.value)
            }
          } className="border border-secondary w-[90%] h-[50px] rounded-2xl p-3 m-4 outline-none" />

          <input type="password" placeholder="Password" onChange={
            (e) => {
              setPassword(e.target.value)
            }
          } className="border border-secondary w-[90%] h-[50px] rounded-2xl p-3 m-4 outline-none" />

          <p className="w-[90%] pr-2 text-right mr-5">Forgot password{" "}<Link to='/forgot-password' className="text-primary font-bold">Reset</Link></p>
          <button onClick={login} className="w-[90%] h-[50px] bg-accent rounded-xl m-4 font-bold">Login</button>
          <button className="w-[90%] h-[50px] border-2 border-secondary rounded-xl m-4 text-primary font-bold">Login with google</button>
          <p className="w-[90%] pr-2 text-right mr-5">Don't have an account{" "}<Link to='/signup' className="text-primary font-bold">SignUp</Link></p>

        </div>

      </div>

    </div>
  )
}
