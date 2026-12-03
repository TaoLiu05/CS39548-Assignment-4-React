import { useState } from 'react'

import Button from "./Components/Button"
import Statistics from './Components/Statistics';
import FeedbackChart from './Components/FeedbackChart';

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

  // function to reset data
  const resetStatistics = () => {
    setGood(0);
    setNeutral(0);
    setBad(0);
  }

  // Check if no button have been clicked yet and if so, return a message. 
  let statistics;
  let feedbackChart;

  if (good + neutral + bad === 0){
    statistics = <p className='empty'>No data collected yet</p>
  }
  else{
    statistics =<Statistics good={good} neutral={neutral} bad={bad} />
    feedbackChart=<FeedbackChart good={good} neutral={neutral} bad={bad}/>
  }

  return (
  
    <main className='app'>
      <h1>Study Session Tracker</h1>
      <h3>How did your study session go?</h3>


      {/* Create buttons for productive, average, and unproductive */}

      <div className='rating-container'>
        <Button text="Productive" handleClick={addGood}className="productive-button"></Button>
        <Button text="Average" handleClick={addNeutral} className="average-button" ></Button>
        <Button text="Unproductive" handleClick={addBad} className="unproductive-button" ></Button>
      </div>

      {/* Create button for resetting the data */}
      <div className='reset-container'>
        <Button text="Reset" handleClick={resetStatistics} className="reset-button"></Button>
      </div>

      {/* render the statistic and feedbackChart */}
      {statistics}
      {feedbackChart}

    </main>

  )
}

export default App
