'use client'

import { ChangeEvent, InputHTMLAttributes, useState } from 'react'

const formatCurrency = (value: number): string => {
  if (isNaN(value)) return ''
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

interface CurrencyInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  name: string
  label?: string
  value?: number
  onChange: (value: number) => void
}

export default function CurrencyInput({
  name,
  label,
  value,
  onChange,
  ...props
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState(
    formatCurrency(value || 0) || '',
  )

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value
    const numericValue = parseFloat(rawValue.replace(/\D/g, '')) / 100

    setDisplayValue(formatCurrency(numericValue))

    onChange(numericValue)
  }

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="block">
          {label}
        </label>
      )}
      <input
        type="text"
        value={displayValue}
        onChange={handleChange}
        placeholder="R$ 0,00"
        className="w-full border-2 border-gray-300 rounded-[8px] p-1"
        {...props}
      />
    </div>
  )
}
