interface ArticleBlock {
  _key?: string
  _type: string
  style?: string
  children?: { text?: string }[]
}

interface TableBlock {
  _key: string
  _type: 'rosteringAutomationTable'
  kind: 'levels' | 'recommendations'
}

export function withRosteringAutomationTables<T extends ArticleBlock>(body: T[]) {
  let addedDrivingImage = false
  let addedLevels = false
  let addedRecommendations = false

  return body.flatMap<ArticleBlock | TableBlock>((block) => {
    if (block._type !== 'block') return [block]

    const spans = block.children ?? []
    const contentSpans = spans.map((span) => Boolean(span.text?.trim()))
    const first = contentSpans.indexOf(true)
    if (first === -1) return []

    const last = contentSpans.lastIndexOf(true)
    const children = spans.slice(first, last + 1).map((span, index, trimmedSpans) => {
      let text = span.text
      if (index === 0) text = text?.trimStart()
      if (index === trimmedSpans.length - 1) text = text?.trimEnd()
      return text === span.text ? span : { ...span, text }
    })
    const content = { ...block, children }
    const text = children.map((span) => span.text ?? '').join('')
    if (!addedDrivingImage && /In between, the car takes on a little more responsibility at each stage, and (?:rostering|scheduling) works in much the same way\./.test(text)) {
      addedDrivingImage = true
      return [content, { _key: 'autonomous-driving-illustration', _type: 'autonomousDrivingIllustration' }]
    }

    if (!addedLevels && /^Six levels of (?:rostering|staff scheduling): from manual to fully autonomous$/.test(text)) {
      addedLevels = true
      return [content, { _key: 'rostering-automation-levels', _type: 'rosteringAutomationTable', kind: 'levels' }]
    }

    if (!addedRecommendations && /A good starting point is to consider which part of (?:rostering|scheduling) takes up the most time or causes the most difficulty\./.test(text)) {
      addedRecommendations = true
      return [content, { _key: 'rostering-automation-recommendations', _type: 'rosteringAutomationTable', kind: 'recommendations' }]
    }

    return [content]
  })
}
