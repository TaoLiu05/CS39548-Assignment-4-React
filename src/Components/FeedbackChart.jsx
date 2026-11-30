
//Accept props 
//Display the bar chart
const FeedbackChart = (props) => {
    //Create the 3 variables for each data
    const good = props.good;
    const neutral = props.neutral;
    const bad = props.bad;

    //Get the largest data
    const maxCount = Math.max(good,neutral,bad);

    //Create variable for width of each data.
    let goodWidth;
    let neutralWidth;
    let badWidth;

    //calculate data width for the bar chart
    if(maxCount != 0){  
     goodWidth = (good / maxCount) * 100;
     neutralWidth =(neutral / maxCount) * 100;
     badWidth = (bad / maxCount) * 100;
    }
    else{
        goodWidth = 0;
        neutralWidth = 0;
        badWidth = 0;
    }

    return(
        //design the bar chart for the data
        <div className="feedback-chart">
            <h2>Feedback Overview </h2>
            <div className="chart-row">
                <p className="bar-name">Productive</p>
                <div className="bar-container">
                    <div className="bar productive-bar" style={{width:`${goodWidth}%`}}></div>
                </div>
                <p>{good}</p>
            </div>
            <div className="chart-row">
                <p className="bar-name">Average</p>
                <div className="bar-container">
                    <div className="bar average-bar" style={{width:`${neutralWidth}%`}}></div>
                </div>
                <p>{neutral}</p>
            </div>
            <div className="chart-row">
                <p className="bar-name">Unproductive</p>
                <div className="bar-container">
                    <div className="bar unproductive-bar" style={{width:`${badWidth}%`}}></div>
                </div>
                <p>{bad}</p>
            </div>
        </div>
    );
};

export default FeedbackChart;