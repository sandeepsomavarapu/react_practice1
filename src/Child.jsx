import { useContext } from "react"
import { CartContext } from "./Day4Examples/CartContext"

export default function Child() {
    const{addToCart}=useContext(CartContext)
    return(
        <div>
            Child :<button onClick={addToCart}>AddToCart</button>
            <h2>from child component</h2>
            <h3>to use component outside it must be exported</h3>

        </div>
    )
}
 function Child1(){
    return(
        <h1>Another Child from same file </h1>
    )
}
 function Greet(){
    return(
        <h1>Hello Goodmoring!!! </h1>
    )
}


export {Child1,Greet}