import React, { useState } from 'react'
import myImage from '../images/download.jpg'


function Cart() {
   const num=150;
   const [count, setCount] = useState(0);
   const [sum, setSum]=useState(num);
      //increment function
      const done=()=>{
        setCount(0);
        setSum(0);
      }
      const decrement= () =>{
          if (count > 0) {

            setCount(count - 1);
            setSum(sum - num);
      }
      }
      const increment= () =>{
        setCount(count + 1);
        setSum(sum + 150);
      }
  return (
    <div>
      <div style={{
        backgroundColor:'#99DAF7',
        height:'20vh',
        textAlign:'center'
      }}>
        <h1>Flipkart</h1>
        <button > Login </button>
      </div>
      <div className='container' style={{
        border:'#222'
      }}>
        <div className='row 'style={{backgroundColor:'#59FF9E'}}>
            <div className='col col-sd-4'>
                <img src={myImage} alt='bottle'/>
            </div>
            <div className='col col-sm-8'>
              <p>Thermosteel Bottles
              Insulation: Double-walled vacuum insulation keeps beverages hot or cold for up to 24 hours.
              Material: Made from food-grade SS304 stainless steel with a copper coating for better temperature retention.
              Durability: Sturdy, shatterproof, scratch-resistant, and rust-resistant, built for daily use.
              Leakproof: Tight seals prevent spills and leaks, and are condensation-free.
              Health Benefits: BPA-free and don't retain or alter flavors.
              </p>
              <span style={{color:'red'}}>$150</span>
            </div>
            <br/>
            <div className='col col-sm-6'>
              <h4>selct the number of products</h4>
              <div style={{display:'flex'}}>
                  <button onClick={decrement}>-</button>
                  <form>
                      <input type='number' style={{width:'40px'}} value={count}/>
                  </form>
                  <button onClick={increment}>+</button>
              </div>
              <button class="btn btn-sm btn-warning">Add to cart</button>
              <button class="btn btn-sm btn-warning" onClick={done}>Clear all</button>
            </div>
            <div className='col col-sm-6'>
              <h4>price:{sum}</h4>
              <button class="btn btn-sm btn-warning">Buy Now</button>
            </div>
        </div>
      </div>

    </div>
  )
}

export default Cart
