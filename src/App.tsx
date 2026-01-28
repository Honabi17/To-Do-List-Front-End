import '../src/css/App.css'
import {BrowserRouter , Route, Routes} from "react-router-dom"
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import AboutPage from './pages/AboutPage'



function App() {
  

  return (
    <BrowserRouter>
      <main className='main-content'>
        <Routes>  
          <Route path="/" element={<LoginPage/>} />
          <Route path='/dashboard' element={<DashboardPage/>} />
          <Route path='/aboutPage' element={<AboutPage/>} />
        </Routes>
      </main> 
    </BrowserRouter>
  )
}

export default App;
