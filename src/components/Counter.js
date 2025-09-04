import React, { useState } from 'react'

function Counter() {
    //syntax for State
    const [count, setCount] = useState(0);

    //increment function
    const decrement= () =>{
        if (count > 0) {
            setCount(count - 1);
        }
    }
  return (
    <div style={{display:'flex'}}>
        <button onClick={decrement}>-</button>
        <form>
            <input type='number' style={{width:'30px'}} value={count}/>
        </form>
        <button onClick={ () => setCount(count + 1)}>+</button>
    </div>
  )
}

export default Counter
