const Container = ({children, className = ""}) => {
    return(
        <div className={`mx-auto w-full max-w-300 px-5 md:px-8 ${className}`}>{children}</div>
    )
};

export default Container