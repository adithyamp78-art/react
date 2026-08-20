import { useState } from "react";

function Message(){
    const[isLoggedIn, setIsLoggedIn]=useState(false)


return(
    <div>
        {isLoggedIn ? <p>Welcome back</p> : <p>Please log in.</p>}
        <button onClick={() => setIsLoggedIn(true)}>Log In</button>
    </div>
    )
}
export default Message;