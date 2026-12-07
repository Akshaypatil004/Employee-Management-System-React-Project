import { useState } from "react";

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  const submitHandler = (e)=>{
    e.preventDefault();

    setEmail('')
    setPassword('')
  }
  return (
    <div className='flex w-screen h-screen justify-center items-center'>
        <div className='border-2 border-emerald-800 p-20 rounded-2xl'>
            <form className="flex flex-col justify-center items-center " 
            onSubmit={(e)=>{
              submitHandler(e)
            }} autoComplete="off">

              <input required 
              className="rounded-full text-xl border-2 border-emerald-800 bg-transparent outline-none py-2 px-5 placeholder:text-grey-500 placeholder:italic" type="email" name="username" placeholder="Enter username"
              value={email} 
              onChange={(e)=>{
                  setEmail(e.target.value)
              }}

              />
              <input  required 
              className="rounded-full text-xl border-2 border-emerald-800 bg-transparent outline-none py-2 px-5 mt-4 placeholder:text-grey-500  placeholder:italic" type="password" name="password" placeholder="Enter password"
              value={password}
              onChange={(e)=>{
                setPassword(e.target.value)
              }}
              autoComplete="new-password"
              />
              <button  className="rounded-full font-semibold  hover:bg-emerald-900 border-none bg-emerald-800 outline-none py-2 px-5 mt-5 w-full  placeholder:text-white">Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login
