import React, { useState,useCallback,useEffect,useRef} from 'react'
import usecurrencyinfo from './hooks/usecurrencyinfo';

import {Inputbox as InputBox} from './components';

const Mytest = () => {
  const [amount,setAmount]=useState();
  const [fromCurrency,setFromCurrency]=useState('inr');
  const [toCurrency,setToCurrency]=useState('usd');
  const[convertedAmount,setConvertedAmount]=useState();

  const currencyInfo=usecurrencyinfo(fromCurrency);
  const options=Object.keys(currencyInfo);

  const swap=()=>{
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setConvertedAmount(amount)
    setAmount(convertedAmount)

  }

  const convert=()=>{
      setConvertedAmount(Math.floor(amount * currencyInfo[toCurrency]));
  }

  return (
     <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
    style={{backgroundImage: `url(https://images.pexels.com/photos/4497591/pexels-photo-4497591.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)`}}
    >
      <div className='w-full'>
        <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
          <form onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}>
            <div className='w-full mb-1'>
              <InputBox
              label="from"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              onAmountChange={(amount) => setAmount(amount)}
              selectedCurrency={fromCurrency}
              />
            </div>
            <div className='relative w-full h-0.5'>
              <button
              className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5'
              onClick={swap}
              >Swap</button>
            </div>
            <div className='w-full mb-1'>
              <InputBox
              label="to"
              currencyOptions={options}
              amount={convertedAmount}
              onCurrencyChange={(currency) => setTo(currency)}
              selectedCurrency={toCurrency}
              amountDisabled
              />
            </div>
            <button
            type='submit'
            className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'
            >Convert {fromCurrency.toUpperCase()} to {toCurrency.toUpperCase()}</button>
          </form>
        </div>
      </div>

    </div>
  )
}

export default Mytest