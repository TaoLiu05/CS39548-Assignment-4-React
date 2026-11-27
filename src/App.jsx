import { useState } from 'react'

import Button from "./Components/Button"
import Statistics from './Components/Statistics';

import './App.css'


const App = () => {

  // state variables 
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  // function to increment good 
  const addGood = () => {
    setGood(good + 1)
  }

  // function to increment neutral 
  const addNeutral = () => {
    setNeutral(neutral + 1)
  }

  // function to increment bad 
  const addBad = () => {
    setBad(bad + 1)
  }

  // Check if no button have been clicked yet and if so, return a message. 
  let statistics;

  if (good + neutral + bad === 0){
    statistics = <p className='empty'>No data collected yet</p>
  }
  else{
    statistics =<Statistics good={good} neutral={neutral} bad={bad} />
  }

  return (
  
    <main className='app'>
      <h1>Study Session Tracker</h1>

      {/* Create buttons for productive, average, and unproductive */}
        <Button text="Productive" handleClick={addGood}></Button>
        <Button text="Average" handleClick={addNeutral} ></Button>
        <Button text="Unproductive" handleClick={addBad} ></Button>
    
      {/* Display the statistic */}
      {statistics}

    </main>

  )
}

export default App
