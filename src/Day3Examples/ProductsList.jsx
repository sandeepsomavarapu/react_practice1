import React, { useState } from 'react'

export default function ProductsList({msg,name,age}) {
    const [count, setCount] = useState(0);// class component -->this.state,this.setState

    const incrementTen = () => {
        console.log(msg+" , "+name+" ,"+age)
        setCount(count + 10)
    }
    const reset = () => {
        setCount(0)
    }

    return (
        <div>
            <h2>Counter :{count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={incrementTen}>+10</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}
