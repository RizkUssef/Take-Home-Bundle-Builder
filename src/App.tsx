import { Outlet } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <section className='flex justify-center items-center w-full mx-auto'>
      <Outlet />
    </section>
  )
}

export default App
