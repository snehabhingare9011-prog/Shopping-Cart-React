import { remove,add } from '../redux/slice/CartSlice';
import { useDispatch, useSelector } from 'react-redux';
import {toast} from 'react-hot-toast'
const Product = ({card}) => {
  const dispatch=useDispatch();
  const cart=useSelector((state)=>state.cart.cart);
const title=card?.title||"";
console.log(card.image);

function removeFromCart(){

dispatch(add(card));
  toast.error("Item remove Successfully");
  dispatch(remove(card.id));

}
function addToCart(){
  dispatch(add(card));
toast.success("Item added Successfully");
}
 
  return (
    <div>
        <h1>{title.length>17?`${title.substring(0,17)}...`:`${title}...`}</h1>
        <p>{`${card.description.substring(0,150)}..`}</p>

        <img src={card?.image} alt="product"></img>
        <h1>${card?.price}</h1>
       {
          cart.some((p)=>p.id === card.id) ? (
             <button onClick={removeFromCart}>Remove Item</button>
          ) : (
              <button onClick={addToCart}>Add To Cart</button>
           )
}
    </div>
  )
}

export default Product