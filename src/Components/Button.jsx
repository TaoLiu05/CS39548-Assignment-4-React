//accepts props and display a button
//Uses props.text as its button label
//Uses props.handleClick as its onClick event handler
const Button = (props) => {
    return (
        <button onClick={props.handleClick} className={props.className}>
            {props.text}
        </button>
    );
};

export default Button;


