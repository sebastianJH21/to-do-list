import { useState } from 'react'
import './App.css'
import ListTasks from './ListTasks/ListTasks.jsx'
import Searcher from './Searcher/Searcher.jsx'

function App() {
  const [textSearch, setTextSearch] = useState('')
  const [statusFind, setSatusFind] = useState(null)
  return (
    <>
      <Searcher setTextSearch={setTextSearch}  setStatusFind={setSatusFind}/>
      <ListTasks textSearch={textSearch} statusFind={statusFind} />
    </>
  )
}

export default App
