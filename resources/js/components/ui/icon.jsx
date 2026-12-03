// Pembungkus <svg> bergaya garis, dipakai untuk ikon kecil di dashboard.
export default function Svg({ className = 'h-5 w-5', children }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}