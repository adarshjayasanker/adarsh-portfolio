import clsx from "clsx";

const variants = {
primary: 'bg-brand-50 text-brand-700',
secondary: 'bg-slate-100 text-slate-700',
success: 'bg-green-50 text-green-700',
warning: 'bg-amber-50 text-amber-700',
outline: 'border border-slate-200 text-slate-700',
}

const Badge = ({children, variant="secondary", className}) => {
    return(
        <span className={clsx('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', variants[variant], className)}>{children}</span>
    )
}

export default Badge;