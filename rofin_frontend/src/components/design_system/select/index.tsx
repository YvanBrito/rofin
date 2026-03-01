import { ChangeEventHandler } from 'react'

interface inputProps {
  name: string
  label?: string
  value?: string
  className?: string
  disabled?: boolean
  options: Array<{ label: string; value: string }>
  onChange?: ChangeEventHandler<HTMLSelectElement>
}
export default function Select({
  name,
  label,
  value,
  className,
  disabled,
  options,
  onChange,
}: inputProps) {
  return (
    <div className={className ? className : `w-full`}>
      {label && (
        <label htmlFor={name} className="block">
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full border-2 border-gray-300 rounded-[8px] p-[7px]"
      >
        {options.map(({ label, value }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}
