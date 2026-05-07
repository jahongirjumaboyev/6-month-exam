import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Teampage, { Teampage1, Teampage2, Teampage3, Teampage4, Teampage5, Teampage6, Teampage7 } from './components/Teampage'
import Header from "./components/Header"
import Teamwork from "./components/Teamwork"
import Footer from "./components/Footer"
import Career from './components/Career'
import CareerInner from './components/CareerInner'
import BlogPage from './components/BlogPage'
import BlogPageInner from './components/BlogPageInner'
import Policy from './components/Policy'


function App() {
  return(
    <BrowserRouter>
    <Header />

      <Routes>
        <Route path="/" element={<Teamwork />}/>
        <Route path="/person1" element={<Teampage />}/>
        <Route path="/person2" element={<Teampage1 />}/>
        <Route path="/person3" element={<Teampage2 />}/>
        <Route path="/person4" element={<Teampage3 />}/>
        <Route path="/person5" element={<Teampage4 />}/>
        <Route path="/person6" element={<Teampage5 />}/>
        <Route path="/person7" element={<Teampage6 />}/>
        <Route path="/person8" element={<Teampage7 />}/>
        <Route path="/career" element={<Career />}/>
        <Route path="/careerInner" element={<CareerInner />}></Route>
        <Route path="/blog" element={<BlogPage />}></Route>
        <Route path="/bloginner" element={<BlogPageInner />}></Route>
        <Route path="/policy" element={<Policy />}></Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
