import React, { useState, useEffect } from 'react'
import './App.css'
import type { Profession, Craft, DropdownFormProps, InputFormProps } from './service/profession'
import Forms from './components/Forms'
import Recipe from './components/Recipe'
import professionService from './service/profession'

function xpChart(): number[] {
  const X: number = 20
  let start: number = 0
  const XPChart: number[] = []
  XPChart.push(0)
  for (let i = 1; i <= 200; i++) {
    start = start + i * X
    XPChart[i] = start
  }
  return XPChart
}

function findLevelByXp(targetXp: number, xpChart: number[]): number {
  for (let i = 0; i < xpChart.length - 1; i++) {
    if (targetXp >= xpChart[i] && targetXp < xpChart[i + 1]) {
      return i + 1
    }
  }
  return 200
}

function remainingXpToLevelUp(targetXp: number, xpChart: number[]): number[] {
  const lowerBound = xpChart[findLevelByXp(targetXp, xpChart) - 1]
  const upperBound = xpChart[findLevelByXp(targetXp, xpChart)]
  const result = Math.floor(((targetXp - lowerBound) / (upperBound - lowerBound)) * 100)
  return [result, targetXp, lowerBound, upperBound]
}

const Header = () => {
  return (
    <div className="header">
      <span className="header-text">DofusDB</span>
      <span className="button-wraper">
        <button className="header-text" id="login-button">
          Connexion
        </button>
      </span>
    </div>
  )
}

const Description = () => {
  return (
    <div className="intro-container">
      <h2 className="intro-title">XP Métier</h2>
      <p className="intro-text">
        Séléctionner votre métier, insérer votre nombre de points d'expérience, vérifier le coefficient d'xp (almanax, etc...)
      </p>
      <p className="intro-text">Puis séléctionner les recettes intéressantes pour vous grâce aux actions !</p>
    </div>
  )
}

const LevelProgression = ({ userLevel, userExperience }: { userLevel: number; userExperience: number }) => {
  const [hovered, setHovered] = useState(false)
  const toggleHover = () => {
    setHovered(!hovered)
  }

  const [progress, , , upperBound] = remainingXpToLevelUp(userExperience, xpChart())
  const progressStyle = {
    '--progress': `${Math.min(progress, 100)}%`
  } as React.CSSProperties
  return (
    <div className="progression-container">
      <label className="progression-text" htmlFor="levelXP">
        Niveau:<b>{` ${userLevel}`}</b>
      </label>
      <div onMouseEnter={toggleHover} onMouseLeave={toggleHover} className="progress-bar">
        <div className="progress-bar filled-part" style={progressStyle}></div>
      </div>
      {
        <div className={`numeric-progress ${hovered && 'show'}`}>
          {` ${Math.min(progress, 100)}% (${userExperience} / ${upperBound})`}
        </div>
      }
    </div>
  )
}

function App() {
  const [professions, setProfessions] = useState<Profession[]>([])
  const [previousCrafts, setPreviousCrafts] = useState<Craft[]>([])
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [currentProfessionName, setCurrentProfessionName] = useState<string | null>(null)

  const [currentLevel, setCurrentLevel] = useState<number>(0)
  const [currentXP, setCurrentXP] = useState<number>(0)
  const [currentCoefficientXP, setCurrentCoefficientXP] = useState<number>(100)
  const [currentCheckboxState, setCurrentCheckboxState] = useState<boolean>(false)
  const [query, setQuery] = useState<string>('')

  const LIMIT: number = 10
  const selectedProfession: string = currentProfessionName ?? professions[0]?.name ?? ''
  const filteredProfessions: Craft[] = professions
    .filter((profession: Profession) => profession.name.match(selectedProfession))
    .flatMap((profession: Profession) => profession.recipes)
    .filter((recipe: Craft) => recipe.level <= Math.max(1, Math.min(currentLevel, 200)))
    .filter((recipe: Craft) => recipe.name.toLowerCase().includes(query.toLowerCase()))
    .reverse()

  const professionCraftPerPage: Craft[] = filteredProfessions.filter(
    (_craft, craftIndex) => craftIndex >= LIMIT * (currentPage - 1) && craftIndex < currentPage * LIMIT
  )
  const ProfessionsName: string[] = professions.map(({ name }) => name)
  const coefficients: number[] = [100, 125, 150, 200, 250, 300, 375, 400, 450, 600]

  useEffect(() => {
    professionService
      .getProfessions()
      .then((fetchedData: Profession[]) => {
        setPreviousCrafts(previousCrafts.concat(fetchedData.flatMap((profession) => profession.recipes)))
        setProfessions(professions.concat(fetchedData))
      })
      .catch((error) => console.log(error))
  }, [])

  useEffect(() => {
    filteredProfessions.forEach((craft, index) => {
      if (JSON.stringify(craft) !== JSON.stringify(previousCrafts[index])) {
        setCurrentPage(1)
        setPreviousCrafts(filteredProfessions)
      }
    })
  }, [filteredProfessions, previousCrafts])

  const changeLevel = (event: React.ChangeEvent<HTMLInputElement>): void => {
    event.preventDefault()
    const newValue = event.currentTarget.value
    const finalValue = isNaN(parseInt(newValue)) ? 0 : parseInt(newValue)
    setCurrentLevel(finalValue)
    const updatedXP = xpChart()[Math.max(1, Math.min(finalValue, 200)) - 1]
    setCurrentXP(updatedXP)
  }

  const changeXp = (event: React.ChangeEvent<HTMLInputElement>): void => {
    event.preventDefault()
    const newValue = event.currentTarget.value
    const finalValue = isNaN(parseInt(newValue)) || newValue === undefined ? 0 : parseInt(newValue)
    setCurrentXP(finalValue)
    const updatedLevel = findLevelByXp(finalValue, xpChart())
    setCurrentLevel(updatedLevel)
  }

  const toggleBonus = (): void => {
    setCurrentCheckboxState(!currentCheckboxState)
  }
  const professionForm: DropdownFormProps<string> = {
    label: 'Métier',
    collection: ProfessionsName,
    currentValue: selectedProfession,
    onValueChangeHandler: setCurrentProfessionName
  }

  const levelForm: InputFormProps<number> = {
    label: 'Niveau',
    currentValue: currentLevel,
    onValueChangeHandler: changeLevel
  }

  const xpForm: InputFormProps<number> = {
    label: "Point d'expérience",
    currentValue: currentXP,
    onValueChangeHandler: changeXp
  }

  const coefficientForm: DropdownFormProps<number> = {
    label: "Coefficient d'xp",
    collection: coefficients,
    currentValue: currentCoefficientXP,
    onValueChangeHandler: setCurrentCoefficientXP
  }

  const bonusForm: InputFormProps<boolean> = {
    label: 'Bonus serveur Épique',
    currentValue: currentCheckboxState,
    onValueChangeHandler: toggleBonus
  }

  const navigateToPage = (page: number) => {
    setCurrentPage(page)
  }

  const handlerQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value
    const regex: RegExp = /[^0-9!@#$%^&*()]/g
    return regex.test(value) ? setQuery(value) : setQuery('')
  }
  return (
    <div className="app-container">
      <Header />
      <div className="content-container">
        <Description />
        <Forms
          professionForm={professionForm}
          levelForm={levelForm}
          xpForm={xpForm}
          coefficientXPForm={coefficientForm}
          bonusForm={bonusForm}
        />
        <LevelProgression userLevel={Math.max(1, Math.min(currentLevel, 200))} userExperience={currentXP} />
        <Recipe
          userLevel={Math.max(1, Math.min(currentLevel, 200))}
          userQuery={query}
          onQueryChange={handlerQueryChange}
          crafts={professionCraftPerPage}
          currentPage={currentPage}
          totalPage={Math.ceil(filteredProfessions.length / LIMIT)}
          navigateToPageFunction={navigateToPage}
        />
      </div>
    </div>
  )
}
export default App
