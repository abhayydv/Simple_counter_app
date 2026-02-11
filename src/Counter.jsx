import { useState } from "react";
import'./Counter.css'

function Counter() {
  const [count,setCount] = useState(0);

  function increase() {
    setCount(count+1);
  }

  function decrease(){
    if(count > 0){
        setCount(count-1);
    }
  }

  function reset(){
    setCount(0);
  }

  return (
    <>
      <div id="page">
        <h1>Counter App</h1>
        <h2>{count}</h2>
        <div className="btn">
            <button onClick={increase}>+</button>
            <button onClick={decrease}>-</button>
            <button onClick={reset}>R</button>
        </div>
      </div>
    </>
  )
}

export default Counter;