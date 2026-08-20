import { useState } from "react";

function PassFail(){
   const[Score,setScore]=useState(72)
function handleIncrease(){
    setScore(Score+1)
}
function handleDecrease(){
    setScore(Score-1)
}


return(
    <div>
        <h2>score:{Score}</h2>
        <p>{Score>=50 ? "pass": "fail"}</p>
        <button onClick={handleIncrease}>+</button>
        <button onClick={handleDecrease}>-</button>
    </div>
)
}
export default PassFail;