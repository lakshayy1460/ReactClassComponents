import { useState } from 'react'
import './App.css'
import NewCounter from './components/NewCounter';
import OldCounter from './components/OldCounter';

function App() {

  const [count, setCount] = useState(0);

  return (
    <div>
      <h1 style={{color: "brown"}}> Welcome </h1>
      <NewCounter name="New Counter"/>
      <hr />
      <OldCounter name="Old Counter"/>
    </div>
  )
}

export default App
