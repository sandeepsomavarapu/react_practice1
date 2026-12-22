import React, { useContext } from 'react'
import { CartContext } from './Day4Examples/CartContext'

const FunctionalComponentDemo = () => {
  const {cartCount}=useContext(CartContext)
  return (
    <div>
        <h1> Shopping Cart :{cartCount}</h1>
    </div>
  )
}

export default FunctionalComponentDemo

