
import { useSelector } from 'react-redux'
import CartItem from '../component/CartItem'

import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Cart = () => {
console.log("hello cart")
const[totalAmount,setTotalAmount]=useState(0)
const cart=useSelector((state)=>state.cart.cart);

  useEffect(() => {
  const total = cart.length > 0
    ? cart.reduce((acc, curr) => acc + curr.price, 0)
    : 0;

  setTotalAmount(total);
}, [cart]);



  return (
    <div>
      {
        cart.length>0?(
       <div>
        <div>
        {
         cart.map((post)=>{
        return <CartItem post={post}/>

        })
        }

        </div>
        <div>
        <div>
        <div>Your Cart</div>
        <div>Summary</div>
        <p><span>Total Items:{cart.length}</span></p>
        
        </div>
        <div>
         <p>Total Amount:{totalAmount}</p>
         <p>Checkout Now</p>
        </div>
         </div>
       
          </div>
       
        
   
         ):(<div>
          <p>Your Cart is Empty</p>
       <NavLink to='/'><button >Shop Now</button></NavLink> 
         </div>)

        

      }

    
    </div>
    )
 
}

export default Cart


  



