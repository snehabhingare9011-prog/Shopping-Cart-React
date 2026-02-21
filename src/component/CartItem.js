import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { remove } from '../redux/slice/CartSlice';
import {toast} from 'react-hot-toast';
const CartItem = ({post}) => {
    const dispatch=useDispatch();
  return (
    <div>
        <div>
       <img src={post.image} alt=""></img>
        </div>
        <div>
          <h1>{post.title.length>17?`${post.title.substring(0,17)}...`:`${post.title}...`}</h1>
         <p>{`${post.description.substring(0,150)}..`}</p>
        <h1>${`${post.price}`}</h1>
          <RiDeleteBin6Line onClick={()=>{
            dispatch(remove(post.id))
            toast.error("item Remove Successfully");
            
          }}/>
        </div>
    </div>
  )
}

export default CartItem