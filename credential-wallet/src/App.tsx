import SecureDataMask from './components/SecureDataMask'
import './App.css'

function App() {
  let data = "1234-1234-1234";

  return (
    <>
      <div className="App">
        <h1>Credential Wallet</h1>
        <SecureDataMask data={data} />
      </div>

      
    </>
  )
}

export default App
