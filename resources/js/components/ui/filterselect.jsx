import { useId } from 'react';
import Select2 from './select2';

// Filter dropdown bergaya Select2. options: [{ value, label }]
export default function FilterSelect({ label, value, onChange, options, placeholder = 'Pilih…', className = '' }) {
    const id = useId();
    return (
        <div className={className}>
            <label htmlFor={id} className="sr-only">{label}</label>
            <Select2
                id={id}
                value={value}
                onChange={onChange}
                options={options}
                placeholder={placeholder}
                ariaLabel={label}
            />
        </div>
    );
}
