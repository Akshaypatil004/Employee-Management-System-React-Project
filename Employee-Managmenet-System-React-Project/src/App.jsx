import { useEffect } from "react"
import Login from "./components/Auth/Login"
import { setLocalStorage } from "./utils/localStorage"

const App = () => {
  useEffect(()=>{
    setLocalStorage()
  },[])

  return (
    <>
    <Login />
    {/* <EmployeeDashabord /> */}
    {/* <AdminDashabord /> */}
    </>
  )
}

export default App
