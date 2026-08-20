function CourseList(){
    const course=[
        {id: 1, name: "python", description: "a"},
        {id: 2, name: "java", description: "b"},
        {id: 3, name: "html", description: "c"},
        {id: 4, name: "css", description: "d"},   
     ]

return(
    <div>
        <ul>
            {course.map((course)=>(
                <div key={course.id}>
                    <li>{course.name}</li>
                    <li>{course.description}</li>
                </div>

            ))}
        </ul>
    </div>
)
}
export default CourseList;