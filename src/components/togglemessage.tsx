import { useState } from "react";

function ToggleMessage(){

 const[isShow,setIsShow]=useState(false)

 function handleToggle(){
  setIsShow(!isShow);
 }

 return(
  <div>
    <p>{isShow?"wertyui":".."}</p>
    <button onClick={handleToggle}>{isShow ? "hide" : "shows"}</button>
  </div>
 )

}
export default ToggleMessage;

