import { type Token } from '../service/profession'

function buildToken(currentPage: number, totalPage: number): Token[] {
  const start: number = 1
  const end: number = totalPage

  if (end <= 1) {
    return []
  }

  const tokens: Token[] = [
    { kind: 'icon', value: start, content: 'first_page' },
    { kind: 'icon', value: currentPage - 1, content: 'keyboard_arrow_left' },
    { kind: 'page', value: start, content: start.toString() }
  ]

  if (end <= 7) {
    for (let i = 2; i < end; i++) {
      tokens.push({ kind: 'page', value: i, content: i.toString() })
    }
  } else {
    const window: number = 1
    const hasLeftDots: boolean = currentPage > 4
    const hasRightDots: boolean = end - currentPage > 3

    const left: number = hasLeftDots ? Math.min(currentPage - window, end - 4) : start + 1
    const right: number = hasRightDots ? Math.max(currentPage + window, start + 4) : end - 1
    const shift: number = hasLeftDots && hasRightDots ? 2 : 5

    if (hasLeftDots) {
      tokens.push({ kind: 'dots', value: currentPage - shift, content: '...' })
    }
    for (let i = left; i <= right; i++) {
      tokens.push({ kind: 'page', value: i, content: i.toString() })
    }
    if (hasRightDots) {
      tokens.push({ kind: 'dots', value: currentPage + shift, content: '...' })
    }
  }

  tokens.push({ kind: 'page', value: end, content: end.toString() })
  tokens.push({ kind: 'icon', value: currentPage + 1, content: 'keyboard_arrow_right' })
  tokens.push({ kind: 'icon', value: end, content: 'last_page' })

  return tokens
}

const Pagination = ({ currentPage, totalPage, goToPageFunction }: { currentPage: number; totalPage: number; goToPageFunction: (page: number) => void }) => {
  const handleNavigate = (page: number) => {
    return goToPageFunction(page)
  }

  const tokens = buildToken(currentPage, totalPage)
  const selectedButton: string = 'page-button-selected'
  const defaultButton: string = 'page-button'
  const isSelected = (tokenValue: number, tokenKind: string) => tokenValue === currentPage && tokenKind !== 'icon'
  const outOfBound = (value: number) => value < 1 || value > totalPage
  const endPointReached = (value: number) => value === currentPage || outOfBound(value)
  return (
    <div className="page-button-container">
      {tokens.map(({ kind, value, content }, index) => {
        return (
          <button
            className={`${defaultButton} ${isSelected(value, kind) && selectedButton} ${kind === 'icon' && 'material-icons page-navigation-icon'} ${
              kind.match('icon') && endPointReached(value) && 'page-navigation-disabled'
            }`}
            key={index}
            disabled={kind === 'icon' && endPointReached(value)}
            onClick={() => handleNavigate(value)}
          >
            {content}
          </button>
        )
      })}
    </div>
  )
}

export default Pagination
