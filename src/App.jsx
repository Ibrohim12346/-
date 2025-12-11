import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("red");
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(false);
  const [name, seyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("uz");




  return (
    <>
      <div style={{ backgroundColor: color ? "yellow" : 'red' }}>
        <h1>masala 1</h1>
        <button onClick={() => setColor(!color)}>{color ? "yellow" : "red"}</button>
        <h1>masala 2</h1>
        <button onClick={() => setOpen(!open)}>{open ? 'close door' : 'open door'}</button>
        <h1>masala 3</h1>
        <input type={text ? 'text' : 'password'} />
        <button onClick={() => setText(!text)}>{text ? 'close text' : ' open text'}</button>
        <h1>masala 4</h1>
        <input onChange={(e) => seyName(e.target.value)} type="text" placeholder='Your Name' />
        <h1>My Name is: {name}</h1>
        <h1>masal 5</h1>
        <button onClick={()=> setLoading(!loading)}>{loading? 'yuklanmoqda' : 'yuklab olish'}</button>
        <h1>masal 6</h1>
        <button onClick={()=> setLang(!lang)}>{lang? "EN": 'UZ'}</button>
      </div>
    </>
  )
}

export default App
