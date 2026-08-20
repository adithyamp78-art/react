import { useState } from "react"

function PassFail(){
    const[Score,setScore]=useState(72)

function handleAdd(){
  setScore(Score+1)  
}
    
function handleRemove(){
    setScore(Score-1)
}

return(
    <div>
        <h2>Score:{Score}</h2>
        <p>{Score>=50 ? "pass":"fail"}</p>
        <button onClick={handleAdd}>+</button>
        <button onClick={handleRemove}>-</button>
    </div>
)
}
export default PassFail;