import Pagination from './Pagination'
import { type Craft } from '../service/profession'
import type React from 'react'

function craftXp(userLevel: number, craftLevel: number, craftXpRatio: number): number {
  const craftXP: number = craftLevel * 20
  const decayFactor: number = 1.0 + 0.1 * Math.pow(userLevel - craftLevel, 1.1)
  return Math.floor((craftXP / decayFactor) * craftXpRatio)
}

const RecipeHeader = ({ query, onQueryChange }: { query: string; onQueryChange: React.ChangeEventHandler<HTMLInputElement> }) => {
  return (
    <div className="recipe-header-container">
      <h2 className="recipe-header">Recettes</h2>
      <div className="recipe-query">
        <input className="recipe-query-input" type="text" value={query} onChange={onQueryChange} placeholder="Recherche" />
        <span className="material-icons search-icon">search</span>
      </div>
    </div>
  )
}
const RecipeTableRow = ({ craft, userLevel }: { craft: Craft; userLevel: number }) => {
  const XP: number = craftXp(userLevel, craft.level, craft.craftXpRatio)
  const remainderToNextNLevel: number = 10 - (userLevel % 10)

  const nextLevels: number[] = [userLevel + remainderToNextNLevel, userLevel + (remainderToNextNLevel + 10)]
  return (
    <tr>
      <td>
        <div>
          <div className="object-col">
            <div className="object-image-container">
              <img className="craft-image" src={craft.img} alt={craft.name} />
            </div>
            <span>{craft.name}</span>
          </div>
        </div>
      </td>
      <td className="level-col">{craft.level}</td>
      <td className="xp-col">{XP}</td>
      <td className="ingredient-col">
        <div className="ingredient-container">
          {craft.ingredients.map((ingredient) => (
            <span key={ingredient.name} className="ingredient-image-container">
              {ingredient.quantity > 1 && <span className="quantity-cell">{ingredient.quantity}</span>}
              <img className="craft-image" src={ingredient.img} alt={ingredient.name} />
            </span>
          ))}
        </div>
      </td>
      <td>
        <div className="action-col">
          <button className="next-level-button">+1</button>
          {nextLevels
            .filter((level) => level <= 200 && XP !== 0)
            .map((level) => (
              <button key={level} className="next-level-button">{`->${level}`}</button>
            ))}
        </div>
      </td>
    </tr>
  )
}

const Recipe = ({
  crafts,
  userLevel,
  userQuery,
  currentPage,
  totalPage,
  onQueryChange,
  navigateToPageFunction
}: {
  crafts: Craft[]
  userLevel: number
  userQuery: string
  currentPage: number
  totalPage: number
  onQueryChange: React.ChangeEventHandler<HTMLInputElement>
  navigateToPageFunction: (page: number) => void
}) => {
  return (
    <div className="recipe-container">
      <RecipeHeader query={userQuery} onQueryChange={onQueryChange} />
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th className="object-col">Objet</th>
              <th className="level-col">Niveau</th>
              <th className="xp-col">XP</th>
              <th className="ingredient-col">Ingrédients</th>
              <th className="action-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {crafts.map((craft) => (
              <RecipeTableRow key={craft.name} userLevel={userLevel} craft={craft} />
            ))}
          </tbody>
        </table>
      </div>
      <Pagination currentPage={currentPage} totalPage={totalPage} goToPageFunction={navigateToPageFunction} />
    </div>
  )
}

export default Recipe
