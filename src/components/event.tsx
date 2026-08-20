function mybutton(){

    function handleClick(){
        alert("Button was clicked!")
        console.log("User clicked!")
    }

    return(
        <button onClick={handleClick}>
            click me
        </button>
    )
}
export default mybutton;