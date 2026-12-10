import './App.css'
import Navbar from './components/shared/Navbar'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Home from './components/Home'
import {createBrowserRouter, RouterProvider, Link} from "react-router-dom"
const appRouter = createBrowserRouter([
  {
    path:"/",
    element: <Home/>
  },
   {
    path:"/login",
    element: <Login/>
  },
   {
    path:"/signup",
    element: <Signup />
   }
 
  //  {
  //   path:"/",
  //   element: <Home/>
  // },
  //  {
  //   path:"/",
  //   element: <Home/>
  // },
  //  {
  //   path:"/",
  //   element: <Home/>
  // }

])
function App() {


  return (
    <>

      {/* <Navbar/> */}

<RouterProvider router={appRouter}/>
    </>
  )
}

export default App
