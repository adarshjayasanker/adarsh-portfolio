import clsx from "clsx";

const variants = {
    default: 'border border-slate-200 bg-white shadow-sm',
    elevated: 'border border-slate-100 bg-white shadow-md',
    outlined: 'border border-slate-200 bg-transparent',
}

const Card = ({children, variant = 'default', className}) => {
    return(
        <div className={clsx('rounded-xl p-6 transition-shadow duration-200', variants[variant], className)}>{children}</div>
    )
};

export default Card;