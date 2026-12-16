// import Topheader from "./components/Topheader"

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Form from "./pages/Form"
import Dashboardlayout from "./layouts/Dashboardlayout"
import Settings from "./pages/Settings"
import { Provider } from "react-redux"
import store from "./store/store"

import Signinpage from "./pages/Signinpage"
import Protectedroute from "./components/protectedroutes/Protectedroute"
import Productform from "./components/Forms/Productform"
import Catergoryform from "./components/Forms/Catergoryform"
import SingleOrderpage from "./pages/Singleorderpage"
import { io } from "socket.io-client"

export const socket=io("https://ecommerce-project-ryms.onrender.com/",{
  auth:{
    token:localStorage.getItem('token')
  }
}
)





const App = () => {
  return (
    <>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<Protectedroute/>}>
              <Route element={<Dashboardlayout/>}>
                  <Route
                  index 
                  element={<Navigate to="/dashboard" replace/>}
                  ></Route>
                <Route path="/dashboard" element={<Dashboard/>}></Route>
                <Route path="/form" element={<Form/>}></Route>
                <Route path="/settings" element={<Settings/>}></Route>
                <Route path="/catergoryform" element={<Catergoryform/>}></Route>
                <Route path="/productform" element={<Productform/>}></Route>
                <Route path="/singleorderpage/:id" element={<SingleOrderpage/>}></Route>
              </Route>
          </Route>
            <Route path="/signinform" element={<Signinpage/>}></Route>
           
            {/* <Route path="/productform" element={<Productform/>}></Route> */}
            {/* <Route path="/catergory" element={<Catergoryform/>}></Route> */}
            {/* <Route path="/catergorytable" element={<Catergorytable/>}></Route> */}
            {/* <Route path='/tables' element={<Ordertable/>}></Route> */}
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  )
}

export default App
