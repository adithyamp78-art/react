function LibraryList(){
    const book=[
        {id: "1", name: "biology", author: "rsfd"},
        {id: "2", name: "physics", author: "ftds"},
        {id: "3", name: "chemistry", author: "fggg"},
    ]

return(
    <div>
        <ul>
            {book.map((books)=>(
                <div key={books.id}>
                    <li>{books.name}</li>
                </div>
                            ))}


        </ul>
    </div>
        
        
    
                
)
}
export default LibraryList;