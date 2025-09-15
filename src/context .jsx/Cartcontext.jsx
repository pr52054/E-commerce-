import React, { createContext, useState } from 'react'
import all_product from '../components/Assets/all_product'

export const ShopContaxt = createContext()

const Cartcontext = (props) => {

  let [Carts, setCarts] = useState([])

  function AddToCart(id){
   let product = all_product.find(p => p.id == id)
   setCarts(prev => [...prev, product])
   console.log(Carts)
  }
  const name = "ram"
  const value = {name, AddToCart, Carts}
  return (
    <ShopContaxt.Provider value={value}>
      {props.children}
    </ShopContaxt.Provider>
  )
}

export default Cartcontext