import { Suspense } from 'react';
import './App.css';
import Banner from './components/Banner/Banner';
import Navbar from './components/Navbar/Navbar';
import Players from './components/Players/Players';
import axios from 'axios';

function App() {

  const dataPromise = axios.get('/data.json');

  return (
    <>
      <header className='min-h-screen'>
        <Navbar></Navbar>
        <Banner></Banner>
      </header>
      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
        <Players dataPromise={dataPromise}></Players>
        </Suspense>
      </main>
    </>
  )
}

export default App
