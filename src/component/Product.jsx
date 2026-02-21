import React, { useState } from 'react'

const Product = ({card}) => {
  const [selected,setSelected]=useState(false);
    const title=card.title;
console.log(card.image)
 
  return (
    <div>
        <h1>{title.length>17?`${title.substring(0,17)}...`:`${title}...`}</h1>
        <p>{`${card.description.substring(0,150)}..`}</p>

        <img src={card.image} alt="product"></img>
        <h1>${card.price}</h1>
        <button>
          {
            selected?<p>Remove Item</p>:<p>Add To Cart</p>
          }
        </button>

    </div>
  )
}

export default Product