import clsx from "clsx";

const variants = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50',
};

const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3 text-base',
};

const Button = ({children, variant= 'primary', size='md', className, type= 'button', disabled= false, ...props}) => {
    return(
        <button type={type} disabled={disabled} className={clsx('inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:pointer-events-none disabled:opacity-50', variants[variant], sizes[size], className)} {...props}>{children}</button>
    )
};

export default Button;