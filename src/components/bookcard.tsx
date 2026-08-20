type data={
    title:string;
    author:string;
    year:number;
}

function BookCard({title,author,year}:data){

return(
    <div>
        <h1>BookCard</h1>
        <h2>title:{title}</h2>
        <h2>author:{author}</h2>
        <h2>year:{year}</h2>
    </div>
)
}
export default BookCard;