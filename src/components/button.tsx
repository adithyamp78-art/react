function Mybutton(){
    function handleClick(){
        alert("you clicked the button!")
        console.log("Button clicked!")
    }
    return(
        <button onClick={handleClick}>
            clickme
        </button>
    )
}
export default Mybutton;