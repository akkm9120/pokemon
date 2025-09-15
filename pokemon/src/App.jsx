import { useState } from 'react'
import './App.css'
import { Header } from './components/Header'
import { Search } from './components/Search'
import { About } from './components/About'
import { Footer } from './components/Footer'
import PokeData from "./PokeData";

function App() {
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  return (
    <div className="app-container">
      <Header />
      
      <main>
        <section id="home" className="hero-section">
          <h1>Hello..! This is your <span className="gradient-text">pokemon search</span></h1>
          <p className="hero-subtitle">Discover amazing Pokémon and explore their unique characteristics</p>
        </section>
        
        <section id="search" className="main-content">
          <Search 
            setPokemon={setPokemon} 
            setLoading={setLoading} 
            setError={setError} 
          />
          <PokeData 
            pokemon={pokemon} 
            loading={loading} 
            error={error} 
          />
        </section>
        
        <About />
      </main>
      
      <Footer />
    </div>
  )
}

export default App
