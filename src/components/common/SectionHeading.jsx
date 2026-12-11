import clsx from "clsx";

const SectionHeading = ({eyebrow, title, description, align= 'left', className}) => {
    return(
        <div className={clsx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
            {eyebrow && (
                <span className="mb-3 block text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</span>
            )}
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
            {description && (
                <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
            )}
        </div>
    )
};

export default SectionHeading