import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  var [bgColor,setBgColor]= useState("")
  const colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple'];

  return (
    <div style={{ backgroundColor: bgColor, height: '100vh', width: '100%' }} >
     
      <div style={{ padding: '20px' }} className=' text-center'>
        <h1 className=' text-center my-5'>Choose Your BackGround</h1>
        {colors.map(color => (
          <button
            key={color}
            onClick={() => setBgColor(color)}
            style={{ backgroundColor: color, color: 'white', margin: '5px', padding: '10px',width:'100px' }}
          className='btn border rounded-pill'>
            {color}
          </button>
        ))}
        <input
          type="color"
          value={bgColor}
          onChange={e => setBgColor(e.target.value)}
          style={{ marginLeft: '20px' ,width:'100px'}} className='btn rounded-pill'
         
        />
         <div className='mt-5'>
          <h4>Your background was changed to {bgColor} !!!!</h4>
         </div>
      </div>
    </div>
  );

}

export default App
