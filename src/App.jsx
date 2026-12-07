import { useState } from 'react'
import './App.css'

function App() {

  const [text, setText] = useState("");
  const [textcase, setTextCase] = useState("");


  const inputvalue = (event) =>{
    const getvalue = event.target.value
    setText(getvalue)
  }

  return (
    <>
     <div className='converter'>
      <h1>Text Case Converter</h1>
      <input type="text" onChange = {inputvalue}/>
      <button onClick={()=>{
        setTextCase("uppercase")
      }}>UPPERCASE</button>
      <button onClick={()=>{
       setTextCase("lowerCase")

      }}>lowercase</button>
      <div> Result: <p style={{textTransform:textcase}}>{text}</p></div>
      </div> 
    </>
  )
}

export default App
