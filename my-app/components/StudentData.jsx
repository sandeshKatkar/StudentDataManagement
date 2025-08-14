import { useState } from 'react'
import './App.css'

function App() {

  const [name,setName]=useState('');
  const [age,setAge]=useState('');
  const [subject1,setSubject1]=useState(0);
  const [subject2,setSubject2]=useState(0);
  const [subject3,setSubject3]=useState(0);
  const [subject4,setSubject4]=useState(0);
  const [subject5,setSubject5]=useState(0);
  const [percentage,setPercentage]=useState(0);
  const[division,setDevision]=useState('')

  const [students,setStudents]=useState([])


  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Calculate percentage
    const totalMarks =
      Number(subject1) +
      Number(subject2) +
      Number(subject3) +
      Number(subject4) +
      Number(subject5);

    const per = totalMarks / 5;
    setPercentage(per);

    // Calculate division
    let div = '';
    if (per >= 60) div = 'First';
    else if (per >= 45) div = 'Second';
    else if (per >= 33) div = 'Third';
    else div = 'Fail';

    setDevision(div);

    // Create student object
    const newStudent = {
      name,
      age,
      subject1,
      subject2,
      subject3,
      subject4,
      subject5,
      percentage: per.toFixed(2),
      division: div,
    };

    // Add to list
    setStudents([...students, newStudent]);

    // Clear form
    setName('');
    setAge('');
    setSubject1(0);
    setSubject2(0);
    setSubject3(0);
    setSubject4(0);
    setSubject5(0);
  };


  
  return (
    <>
    <h1 className='bg-black text-white'> Student Data</h1>
    <form className='border p-5'>
      <h3 className='text-2xl font-semi-bold mb-4'>Enter Details</h3>
      <label>Name:</label>
      <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder='name' className='w-[200px] py-1 px-3 border ml-1'/>

      <label className='ml-5'>Age:</label>
      <input onChange={(e)=>setAge(e.target.value)} value={age} type="text" placeholder='Age' className='w-[200px] py-1 px-3 border ml-1 mb-5'/>
      <br/>
      <label className='mt-5'>Marks:</label>
      <label className='ml-3'>Sub-1: </label>
      <input onChange={(e)=>setSubject1(e.target.value)} value={subject1} type="number" placeholder='subject 1' className='w-[100px] py-1 px-3 border ml-1'/>
      
      <label className='ml-3'>Sub-2: </label>
      <input onChange={(e)=>setSubject2(e.target.value)} value={subject2} type="number" placeholder='subject 1' className='w-[100px] py-1 px-3 border ml-1'/>
      
      <label className='ml-3'>Sub-3: </label>
      <input onChange={(e)=>setSubject3(e.target.value)} value={subject3} type="number" placeholder='subject 1' className='w-[100px] py-1 px-3 border ml-1'/>
      
      <label className='ml-3'>Sub-4: </label>
      <input onChange={(e)=>setSubject4(e.target.value)} value={subject4} type="number" placeholder='subject 1' className='w-[100px] py-1 px-3 border ml-1'/>
      
      <label className='ml-3'>Sub-5: </label>
      <input onChange={(e)=>setSubject5(e.target.value)} value={subject5} type="number" placeholder='subject 1' className='w-[100px] py-1 px-3 border ml-1'/>

      <button className='ml-5 py-1 px-4 bg-green-500 text-semi-bold text-xl rounded-md' type="submit">submit</button>
    </form>

    <div className='flex p-5 align-items-center gap-20 border'>
      <p className= 'text-xl'>Percentage: <span>{percentage}</span></p>
      <p className='text-xl'>Devision: <span>{division}</span></p>
    </div>

    {/* table */}



    </>
  )
}

export default App
