import "./Select.scss"

export interface SelectOption {
  id: string
  label: string
}

export type SelectOptions = SelectOption[]

export interface SelectProps {
  options: SelectOption[]
  label: string
  value: string
  onChange: (value: string) => void
}

export const Select = ({ options, value, onChange, label }: SelectProps) => (
  <label className="label">
    <span>{label}</span>
    <select value={value} onChange={e => onChange(e.target.value)}>
      {options.map(option => (
        <option key={option.id} value={option.id}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
)
