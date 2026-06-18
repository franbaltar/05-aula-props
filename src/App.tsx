import './App.css'
import { Dashboard } from './components/Dashboard'


function App() {

  return (
    <>
      <Dashboard username="Fran"></Dashboard>
      <Dashboard username={null}></Dashboard>
    </>
  )
}

export default App


