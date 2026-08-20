import { useState } from "react";

function Counter(){
    const[count,setcount]=useState(0)
    function handleAdd(){
            setcount(count+1)
    }

    function handleClick(){
        setcount(count-1)

    }
    function handleReset(){
        setcount(0)
    }



    


return(
    <div>
        <h2>count:{count}</h2>
        <button onClick={handleAdd}>click to add </button>
        <button onClick={handleClick}>click to decrease </button>
        <button onClick={handleReset}>click to reset</button>
    
    </div>
)

}
export default Counter;

 