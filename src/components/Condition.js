import React, { useState } from 'react'


function Condition() {
    const [num, setNum]=useState(0);
return(
    <div>
    <h1>NUMBER : {num}</h1>
    <h1>{num%2===0 ? 'Num even' : 'Num odd'}</h1>
    <button className='btn btn-primary' onClick={() => setNum(num + 1)}> + </button>
    </div>
)
}

export default Condition
