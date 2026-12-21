import React, { useState } from 'react'

export default function ProductsList() {
    const [count, setCount] = useState(0);// class component -->this.state,this.setState


    return (
        <div>
            <h2>Counter :{count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>

        </div>
    )
}
