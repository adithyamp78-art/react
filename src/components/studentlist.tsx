s

function StudentList(){
    const student=["Arjun sharma","Priya patel","Rahul menon"]

return(
    <div>
        {student.map((student)=>(<p>{student}</p>
    ))}
    </div>
)
}
export default StudentList;