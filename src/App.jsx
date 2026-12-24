import { Suspense, useState } from 'react';
import './App.css';
import Banner from './components/Banner/Banner';
import Navbar from './components/Navbar/Navbar';
import Players from './components/Players/Players';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';

function App() {

  const [coin, setCoin] = useState(10000000);

  const dataPromise = axios.get('/data.json');

  return (
    <>
      <header className='min-h-screen'>
        <Navbar coin={coin}></Navbar>
        <Banner></Banner>
      </header>
      <main>
        <Suspense fallback={
          <div className='w-full flex justify-center mt-20'><span className="loading loading-spinner loading-lg"></span></div>}>
        <Players dataPromise={dataPromise} coin={coin} setCoin={setCoin}></Players>
        </Suspense>
      </main>

      <ToastContainer />
    </>
  )
}

export default App
