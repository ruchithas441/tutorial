import { Route, Routes } from 'react-router-dom'
import Golang from './Golang'
import Java from './Java'
import Python from './Python'
import Welcome from './Welcome'

function App() {
  

  return (
    <>
      <Routes>
        <Route path = '/' element = {<Welcome />} />
        <Route path = '/java' element = {<Java />} />
        <Route path = '/python' element = {<Python />} />
        <Route path = '/golang' element = {<Golang />} />
      </Routes> 
    </>
  )
}

export default App
