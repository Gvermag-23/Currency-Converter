import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'


function App() {
  const[amount,setAmount]=useState(0);
  const[from,setFrom]=useState("usd")
  const [to,setTo]=useState("inr")
  const[covertedAmount,setConvertedAmount]=useState(0);

  const CurrencyInfo=useCurrencyInfo(from)

  const options=Object.keys(CurrencyInfo);

  const swap=()=>{
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(covertedAmount)
  }
const convert=()=>{
setConvertedAmount(   amount * (CurrencyInfo[to] / CurrencyInfo[from]))
}  

return (
  <div
    className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
    style={{
      backgroundImage: `url('https://imgs.search.brave.com/zQ4S3lMHdTPxCDrdGyeLlFMC3O6OKXllQLEf3mHccKk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9kb2xs/YXItbW9uZXktYmFj/a2dyb3VuZC0xOTQz/NDMyMi5qcGc')`,
    }}
  >
    <div className="w-full">
      <div className="w-full max-w-md mx-auto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          <div className="w-full mb-1">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onAmountChange={(amount)=>setAmount(amount)}
              // onCurrencyChange={currency => setAmount(amount)}
              onCurrencyChange={currency => setFrom(currency)}
              selectCurrency={from}
            />
          </div>

          <div className="relative w-full h-0.5 ">
            <button
              type="button"
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              onClick={swap}
            >
              swap
            </button>
          </div>

          <div className="w-full mb-1">
            <InputBox
              label="To"
               amount={covertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency)=>setTo(currency)}
              selectCurrency={to}
              amountDisable 
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
          >
            Convert{from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  </div>
)

}

export default App
