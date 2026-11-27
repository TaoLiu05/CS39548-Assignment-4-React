//Accepts props
//Displays props.text and props.value
const StatisticLine = (props) => {
    return(
        <div className={props.className}>
        <p>{props.text}</p>
        <p>{props.value}</p>
        </div>
    );
};

export default StatisticLine;