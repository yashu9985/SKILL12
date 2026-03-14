
import React, { useState, useEffect } from "react";
import axios from "axios";

function App(){

  const [students,setStudents] = useState([]);
  const [name,setName] = useState("");
  const [course,setCourse] = useState("");

  useEffect(()=>{
    loadStudents();
  },[]);

  const loadStudents = async ()=>{
    const res = await axios.get("http://localhost:8080/students");
    setStudents(res.data);
  };

  const addStudent = async ()=>{
    await axios.post("http://localhost:8080/students",{name,course});
    loadStudents();
  };

  const deleteStudent = async (id)=>{
    await axios.delete(`http://localhost:8080/students/${id}`);
    loadStudents();
  };

  return(
    <div style={{padding:"20px"}}>
      <h2>Student CRUD App</h2>

      <input placeholder="Name" onChange={e=>setName(e.target.value)} />
      <input placeholder="Course" onChange={e=>setCourse(e.target.value)} />
      <button onClick={addStudent}>Add</button>

      <h3>Student List</h3>
      {students.map(s=>(
        <div key={s.id}>
          {s.name} - {s.course}
          <button onClick={()=>deleteStudent(s.id)}>Delete</button>
        </div>
      ))}

    </div>
  );
}

export default App;
