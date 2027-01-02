

import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./components/Signup";
import LoginPage from "./components/LoginPage";
import PatientSidebar from "./pages/patient/PatientSidebar";
import PatientReport from "./pages/patient/PatientReport";
import PatientAdd from "./pages/patient/PatientAdd";
import PatientView from "./pages/patient/PatientView";
import DrSignup from "./components/DrSignup";
import DrLogin from "./components/DrLogin";
function App() {


  return (
    <>
    <Routes>
      <Route path="/home" element={<Home/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/drsignup" element={<DrSignup/>} />
      <Route path="/drlogin" element={<DrLogin/>} />

      <Route path="patient" element={<PatientSidebar/>}>
         <Route index element={<PatientReport/>} />
         <Route path="add" element={<PatientAdd/>} />
         <Route path="view" element={<PatientView/>} />
      </Route>



    </Routes>
      
    </>
  )
}

export default App
