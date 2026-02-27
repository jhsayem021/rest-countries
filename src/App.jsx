import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'

function App() {
    const CountryPromise = fetch("https://openapi.programming-hero.com/api/all")
        .then(res=>res.json())
  return (
    <>
    <Suspense fallback={<p>Data is Loading</p>} >
    <Countries
    CountryPromise={CountryPromise}
    ></Countries>
    </Suspense>
    </>
  )
}

export default App
