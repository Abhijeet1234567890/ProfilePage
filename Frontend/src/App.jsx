import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddProfile from "./AddProfile";
import ProfileList from "./ProfileList";
import ProfileNav from "./ProfileNav";
import ViewProfile from "./ViewProfile";
import EditProfile from "./EditProfile";
import Contact from "./Contact";


function App()
{


  return(

    <>

    <BrowserRouter>
    <ProfileNav/>
    <Routes>

      <Route path="/" element={<h1>Home Page</h1>}/>
      <Route path="/addprofile" element={<AddProfile/>}/>
      <Route path="/profilelist" element={<ProfileList/>}/>
      <Route path="/editprofile/:id" element={<EditProfile/>}/>
      <Route path="/viewprofile/:id" element={<ViewProfile/>}/>
      <Route path="/about" element={<h1>About Page</h1>}/>
      <Route path="/contact" element={<Contact/>}/>

    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App;