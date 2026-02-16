const Button = (props) =>{
    const {
        className='',
        type='button',
        children,
        onSubmit,
        onClick,
    } = props
    return (
        <button 
            className={`button ${className}`} 
            type={type}
            onSubmit = {onSubmit}
            onClick = {onClick}
        >
            {children}
        </button>
    )
}

export default Button 