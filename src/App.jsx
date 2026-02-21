
import Navbar from './component/Navbar';
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import Cart from './pages/Cart';

const App = () => {

  return (
    <div className=''>
   
   <div className='bg-slate-900'>
         <Navbar/>
   </div>
    <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
    </Routes>


    </div>
  )
}

export default App