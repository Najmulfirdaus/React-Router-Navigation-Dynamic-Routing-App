import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Women from './pages/Women'
import Courses from './pages/Courses'
import Coursedetail from './pages/Coursesdetail'
import Navbar2 from './components/Navbar2'

const App=()=>{
  return( <div className="h-screen bg-black text-white">
    <Navbar/>
    <Navbar2/>
   
 <Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/>
  <Route path='/course' element={<Courses/>}/>
  <Route path='/course/:id' element={<Coursedetail/>}/>
  <Route path='*' element={<Notfound/>}></Route>
   <Route path='/contact' element={<Contact/>}>
  <Route path='men' element={<Men/>}/>
   <Route path='women' element={<Women/>}/>
   </Route>
 </Routes>





  </div>
)}



export default App