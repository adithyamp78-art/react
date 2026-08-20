import { useState } from "react";

function GoodInput(){
    const[text,setText]=useState("")

    function handleChange(event){
        setText(event.target.value)
    }

    return(
        <div>
        <input
        type="text"
        value={text}
        onChange={handleChange}
        />
        <p>text : {text}</p>
        </div>
    )
}
export default GoodInput;