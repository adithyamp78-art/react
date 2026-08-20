import { useState } from "react";

function Button(){
    const [count,setcount]=useState(0)
function toggleLikes(){
    setcount(count+1)
}
function toggleDislike(){
    setcount(count-1)
}

return(
    <div>
        <p>Count : {count}  {count>-1 ? "likes" : "dislikes"}</p>
        <button onClick={toggleLikes}>+</button>
        <button onClick={toggleDislike}>-</button>
        
    </div>
)

}
export default Button;

