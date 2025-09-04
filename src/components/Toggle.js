import React, { useState } from 'react'

function Toggle() {
    const[isdark, setDark]=useState(false)
    return (
        <div style={{
            backgroundColor:isdark ?'#000000ff':'#ffffffff',
            color: isdark ? '#ffffffff':'#000000ff',
            height:'100vh',textAlign:'center',
            padding:'45px'
        }}>
            <h3>{ isdark? 'Theme DARK':'Theme WHITE'}</h3>
            <button onClick={() => setDark(!isdark)}>Toggle Theme</button>
        </div>
    )
}

export default Toggle
