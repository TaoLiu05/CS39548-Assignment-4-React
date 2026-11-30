import StatisticLine from "./StatisticLine";


//Receive three values through props: good, neutral, and bad
//Display each value using StatiticLine
//Calculate the total number of feedback submissions
//calculate the productivity percentage.
const Statistics = (props) => {
    const total = props.good + props.neutral + props.bad;
    let productivity;

    if(total != 0){
        productivity = Math.round((props.good / total) * 100);
    }
    else{
        productivity = 0;
    }

    return(
        <div className="statistics">
            <StatisticLine text="Productive" value={props.good} className="productive" />
            <StatisticLine text="Average" value={props.neutral} className="average"/>
            <StatisticLine text="Unproductive" value={props.bad} className="unproductive"/>
            <StatisticLine text="Total" value={total} className="total"/>
            <StatisticLine text="Productivity Rate" value={`${productivity}%`} className="productivity" />
        </div>
    );
};

export default Statistics;
