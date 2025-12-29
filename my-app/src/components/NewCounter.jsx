import React, { useState } from 'react'
import './NewCounter.css'

function NewCounter(props) {
    const [count, setCount] = useState(0);
    const [count2, setCount2] = useState(0);

  return (
    <div>
      <h1>{props.name}</h1>
    
      <h2>Count: {count}</h2>
      <div>
      <button onClick={() => setCount(count + 1)}> Increment </button>
      <button onClick={() => setCount(count - 1)}> Decrement </button>
      </div>

      <h2>Count: {count2}</h2>
      <div>
      <button onClick={() => setCount2(count2 + 1)}> Increment </button>
      <button onClick={() => setCount2(count2 - 1)}> Decrement </button>
      </div>
        
    </div>
  )
}

export default NewCounter
