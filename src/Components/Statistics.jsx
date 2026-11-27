import StatisticLine from "./StatisticLine";


//Receive three values through props: good, neutral, and bad
//Display each value using StatiticLine
//Calculate the total number of feedback submissions
const Statistics = (props) => {
    const total = props.good + props.neutral + props.bad;

    return(
        <div className="statistics">
            <StatisticLine text="Productive" value={props.good} className="productive" />
            <StatisticLine text="Average" value={props.neutral} className="average"/>
            <StatisticLine text="Unproductive" value={props.bad} className="unproductive"/>
            <StatisticLine text="Total" value={total} className="total"/>
        </div>
    );
};

export default Statistics;
