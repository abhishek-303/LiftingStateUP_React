import { useState } from 'react'
import DisplayData from './DisplayData'
import DataInput from './DataInput'
import './App.css'

function App() {
  const [name, setName] = useState();

  return (
    <>
      <section>
        <h4>Lifting state up in react </h4>
        <DataInput name={name} setName={setName} />
        <DisplayData name={name} />
      </section>
    </>
  )
}

export default App
