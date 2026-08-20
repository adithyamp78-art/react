function CourseList() {
  const courses = ["python", "java", "html", "css"];

  return (
    <div>
      <ul>
        {courses.map((course) => (
          <li>{course}</li>
        ))}
      </ul>
    </div>
  );
}
export default CourseList;
