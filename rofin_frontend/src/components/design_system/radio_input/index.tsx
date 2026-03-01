import { ChangeEventHandler } from 'react'

interface RadioInputProps {
  name: string
  id: string
  label: string
  value: string | number
  onChange?: ChangeEventHandler<HTMLInputElement>
}
export default function RadioInput({
  name,
  id,
  label,
  value,
  onChange,
}: RadioInputProps) {
  return (
    <div className="w-full">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  )
}
