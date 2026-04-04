import { useState, useRef } from 'react'
import styles from '../styles/dropdown.module.css'
import type { DropdownFormProps, InputFormProps, FormProps } from '../service/profession'
import { useOutsideClick } from '../custom_hooks/useOutsideClick'

export function Dropdown<T extends string | number>({ label, collection, currentValue, onValueChangeHandler }: DropdownFormProps<T>) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null!)

  useOutsideClick(rootRef, () => setOpen(false), { enabled: open })
  return (
    <div className="input-form">
      <label className="input-label">{label}</label>
      <div className={styles.dropdown} ref={rootRef}>
        <div className={styles.select} onClick={() => setOpen((v) => !v)}>
          <span className={styles.selectedItem}>{String(currentValue)}</span>
          <span className={`${styles.caret} ${open && styles.caretRotate}`} />
        </div>
        <ul className={`${styles.menu} ${open && styles.menuOpen}`}>
          {collection.map((item) => (
            <li
              key={String(item)}
              className={styles.option}
              onClick={() => {
                onValueChangeHandler(item)
                setOpen(false)
              }}
            >
              {String(item)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const ProfessionForm = ({ label, collection, currentValue, onValueChangeHandler }: DropdownFormProps<string>) => {
  return <Dropdown label={label} collection={collection} currentValue={currentValue} onValueChangeHandler={onValueChangeHandler} />
}

const CoefficientXPForm = ({ label, collection, currentValue, onValueChangeHandler }: DropdownFormProps<number>) => {
  return <Dropdown label={label} collection={collection} currentValue={currentValue} onValueChangeHandler={onValueChangeHandler} />
}

const LevelForm = ({ label, currentValue, onValueChangeHandler }: InputFormProps<number>) => {
  return (
    <form className="input-form" id="center" onSubmit={(e) => e.preventDefault()}>
      <label className="input-label" htmlFor="level"> {label} </label>
      <input className="input" type="number" id="level" name="level" value={currentValue.toString()} onChange={onValueChangeHandler} max={200} />
    </form>
  )
}

const XPForm = ({ label, currentValue, onValueChangeHandler }: InputFormProps<number>) => {
  return (
    <form className="input-form" id="center" onSubmit={(e) => e.preventDefault()}>
      <label className="input-label" htmlFor="xp"> {label} </label>
      <input className="input" type="text" value={currentValue} onChange={onValueChangeHandler} id="xp" name="xp" />
    </form>
  )
}

const BonusForm = ({ label, currentValue, onValueChangeHandler }: InputFormProps<boolean>) => {
  return (
    <div className="input-form-checkbox">
      <input type="checkbox" name="bonus" id="bonus" checked={currentValue} onChange={onValueChangeHandler}></input>
      <label htmlFor="bonus">{label}</label>
    </div>
  )
}

const Forms = ({ professionForm, levelForm, xpForm, coefficientXPForm, bonusForm }: FormProps) => {
  return (
    <div className="form-container">
      <ProfessionForm
        label={professionForm.label}
        currentValue={professionForm.currentValue}
        collection={professionForm.collection}
        onValueChangeHandler={professionForm.onValueChangeHandler}
      />
      <LevelForm label={levelForm.label} currentValue={levelForm.currentValue} onValueChangeHandler={levelForm.onValueChangeHandler} />
      <XPForm label={xpForm.label} currentValue={xpForm.currentValue} onValueChangeHandler={xpForm.onValueChangeHandler} />
      <CoefficientXPForm
        label={coefficientXPForm.label}
        currentValue={coefficientXPForm.currentValue}
        collection={coefficientXPForm.collection}
        onValueChangeHandler={coefficientXPForm.onValueChangeHandler}
      />
      <BonusForm label={bonusForm.label} currentValue={bonusForm.currentValue} onValueChangeHandler={bonusForm.onValueChangeHandler} />
    </div>
  )
}

export default Forms
