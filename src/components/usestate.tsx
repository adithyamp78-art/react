import { useState } from "react";

function Counter(){
    const[count,setcount]=useState(0)
    function handleClick(){
        setcount(count + 1)

    }

    return(
        <div>
            <h2>count: {count}</h2>
            <button onClick={handleClick}>click to add</button>
        </div>
    )
}
export default Counter;