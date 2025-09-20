import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import Login from "./Components/Login"
import About from "./Components/About"
import Contact from "./Components/Contact"
import Header from "./Components/Header"
import Profile from "./Components/Profile"
import Home from "./Components/Home"
import ProtectedRoute from "./Components/ProtectedRoute"

function App() {

  return (
    <div>
      <BrowserRouter>
      <Header />
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
          <Route path="/" element={<Home />} />          
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>        
      </BrowserRouter>
    </div>
  )
}

export default App
