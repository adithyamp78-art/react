type Data = {
  name: string;
  college: string;
  phno: number;
  course: string;
  rollno: number;
};


function Idcard({ name, college, phno, course, rollno }: Data) {
  return (
    <div>
      <h1>Idcard</h1>
      <h2>Name:{name}</h2>
      <h2>College:{college}</h2>
      <h2>Ph no:{phno}</h2>
      <h2>Course:{course}</h2>
      <h2>Roll no:{rollno}</h2>
    </div>
  );
}
export default Idcard;
