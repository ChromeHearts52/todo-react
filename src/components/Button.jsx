const Button = (props) =>{
    const {
        className='',
        type='button',
        children,
        onSubmit,
    } = props
    return (
        <button 
            className={`button ${className}`} 
            type={type}
            onSubmit = {onSubmit}
        >
            {children}
        </button>
    )
}

export default Button 