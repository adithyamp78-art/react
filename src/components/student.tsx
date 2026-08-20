function StudentList(){
    const student=[
        {id: 1, name: "Arjun sharma", course:"Computer science"},
        {id: 2, name: "Priya patel", course:"Data science"},
        {id: 3, name: "Rahul menon", course:"Cybersecurity"},
    ]

return(
    <div>
        {student.map((student)=>(
            <div key={student.id}>
                <h3>{student.name}</h3>
                <p>{student.course}</p>
            </div>
        ))}
    </div>
)
}
export default StudentList;