import { useState } from "react";

function Counter(){
    const[count,setcount]=useState(0)
function handleIncrease(){
    setcount(count+1)
}
function handleDecrease(){
    setcount(count-1)
}
const countColour = count>0 ? "green":"red"

return( 
    <div>
        <h2>count:{count}</h2>
        <p>{count>0 ? "green": "red"}</p>
        <button onClick={handleIncrease}>+Add</button>
        <button onClick={handleDecrease}>-Remove</button>
    </div>
)


}
export default Counter;