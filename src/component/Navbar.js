import React from 'react'
import { FaShoppingCart } from "react-icons/fa";

import logo from './download.png';
import { NavLink } from 'react-router-dom';
const Navbar = () => {
  return (
    <div >
       <div className='flex flex-row justify-between'>
        <NavLink to='/'><img src={logo} alt="" className='h-20'></img></NavLink>
        <div className='flex gap-9'>
            <NavLink to='/'>Home</NavLink>  
           <NavLink to='/cart'><FaShoppingCart className="text-3xl"/></NavLink> 
        </div>
        </div>   
    </div>
  )
}

export default Navbar