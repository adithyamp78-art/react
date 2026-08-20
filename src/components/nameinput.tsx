import { useState } from "react";

function NameInput(){
    const[text , setText]=useState("")

function handleChange(event){
    setText(event.target.value)
}

return(
    <div>
        <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="enter your name" />
        <p>Hello: {text}</p>
    </div>
)

}
export default NameInput;