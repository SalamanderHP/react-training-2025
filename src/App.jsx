import { useEffect, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'


function App() {
  const [username, setUsername] = useState("");
  const [address, setAddress] = useState("");
  const [birth, setBirth] = useState("");
  const [age, setAge] = useState(0);

  const calculateNumber = useMemo(() => {
    return age + 50;
  }, [age])

  const handleChangeUsername = (e) => {
    setUsername(e.target.value);
  }

  const handleChangeAddress = (e) => {
    setAddress(e.target.value);
  }

  const handleChangeBirth = (e) => {
    setBirth(e.target.value);
  }

  const handleSubmit = () => {
    const currentYear = 2025;
    let myAge = currentYear - birth;
    setAge(myAge);
  }

  return (
    <>
      <Header number={calculateNumber} name={username} />
      <div>
        <div>
          <div>
            <label htmlFor="">Username</label>
            <input onChange={(e) => handleChangeUsername(e)} value={username} type="text" name='username' />
          </div>
          <div>
            <label htmlFor="">Address</label>
            <input onChange={(e) => handleChangeAddress(e)} value={address} type="text" name='address' />
          </div>
         <div>
            <label htmlFor="">Birth</label>
            <input onChange={(e) => handleChangeBirth(e)} type="text" name='birth' />
          </div>
        </div>
        <div>
          <div>Username <span>{username}</span></div>
          <div>Address <span>{address}</span></div>
          <div>Age <span>{age}</span></div>
        </div>
        <button onClick={handleSubmit}>Submit</button>
      </div>
      <Footer />
    </>
  )
}

export default App
