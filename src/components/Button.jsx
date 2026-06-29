function Button({children, onClick, style}) { // We create a reusable button component here for the reuse of it in the Button elements throughout the application. 
    return(
        <button onClick={onClick} style={style}>{children}</button>
    );
}

export default Button;
