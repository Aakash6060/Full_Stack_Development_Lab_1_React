import './App.css'
import NavBar from './components/NavBar'
import Header from './components/Header'
import Footer from './components/Footer'
import EmployeeList from './components/EmployeeList'

function App() {
  return (
    <>
      <NavBar />
      <Header />
      <main>
        <h2>Employee Directory</h2>
        <EmployeeList />
      </main>
      <Footer />
    </>
  )
}

export default App
