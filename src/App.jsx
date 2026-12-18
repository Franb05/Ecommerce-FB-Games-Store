import Titulo from './components/Titulo';
import './App.css'

function App() {

  const saludo = "Hola";

  return (
    <main>
      <h1>Ecommerce Reac JS</h1>
      <h2>{saludo}</h2>
      
      <Titulo />
    </main>
  )
}

export default App

