import React from 'react'
import { FaShoppingCart } from "react-icons/fa";

import logo from './newImage.png';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
const Navbar = () => {
  const cart=useSelector((s)=>s.cart.cart);
  return (
    <div className>
       <nav className='flex flex-row item-center h-20 max-w-6xl   mx-auto justify-between'>
        <NavLink to='/'><img src={logo} alt="" className='h-20'></img></NavLink>
        <div className='flex  items-center font-medium text-slate-100 mr-5 space-x-6'>
            <NavLink to='/'>Home</NavLink> 

           <NavLink to='/cart'>
           <div className='relative'>
            <FaShoppingCart className="text-3xl"/>
           <span className='absolute -top-1 -right-2 bg-green-600 flex justify-center items-center rounded-full w-5 h-5 text-white animate-bounce'>{cart.length}</span>
           </div>
           </NavLink> 
        </div>
        </nav>   
    </div>
  )
}

export default Navbar