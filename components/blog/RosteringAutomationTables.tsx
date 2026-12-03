import { localizeUSLink, localizeUSText } from '@/lib/localization/us-blog'
import styles from './RosteringSoftwareTable.module.css'

const levels = [
  ['1. Manual', 'You build and check everything yourself.', '—'],
  ['2. Digital with rule checks', 'You build the roster; software collects preferences and flags problems.', 'RosterLab Free', 'https://rosterlab.com/solutions/free-staff-rostering-software'],
  ['3. Simple automation', 'Software pre-fills shifts using templates and simple rules.', '—'],
  ['4. Mathematical optimisation', 'Software generates the whole roster around competing requirements.', 'RosterLab AI roster generator', 'https://rosterlab.com/solutions/ai-roster-generator'],
  ['5. AI-assisted improvement', 'AI helps investigate problems and improve the setup with human approval.', 'Otto - AI rostering assistant', 'https://rosterlab.com/feature/ai-staff-rostering-assistant'],
]

const recommendations = [
  ['Building the roster is manageable, but staff requests and rule checks are messy', 'Level 2: Digital rostering with rule checks', 'Small GP practices and clinics'],
  ['You spend too much time on repetitive allocations', 'Level 3: Simple automation', 'Community health services'],
  ['Every adjustment creates another conflict.', 'Level 4: Whole-roster optimisation', 'Complex hospital departments (e.g. ED, ICU, radiology) and large nursing and medical workforces'],
  ['You generate rosters but struggle to understand or improve the setup.', 'Level 5: AI-assisted improvement', 'Large hospitals and multi-site healthcare organisations'],
]

export function RosteringAutomationTable({ kind, isUS }: { kind: 'levels' | 'recommendations'; isUS: boolean }) {
  const copy = (text: string) => isUS ? localizeUSText(text) : text
  const headers = kind === 'levels'
    ? ['Level', 'How rostering works', 'Where RosterLab fits']
    : ['Your situation', 'Recommended level', 'Healthcare team examples']
  const layout = kind === 'levels' ? styles.automationLevels : styles.automationRecommendations
  const rows = kind === 'levels' ? levels : recommendations

  return (
    <div className={`not-prose ${styles.comparison} ${styles.articleComparison} ${layout}`}>
      <table className={styles.table} role="table">
        <caption className="sr-only">
          {kind === 'levels' ? 'Rostering automation levels' : 'Recommended rostering automation by team situation'}
        </caption>
        <thead role="rowgroup">
          <tr role="row">
            {headers.map((header) => (
              <th key={header} scope="col" role="columnheader">{copy(header)}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(([label, description, detail, href]) => (
            <tr key={label} role="row">
              <th scope="row" role="rowheader">{copy(label)}</th>
              <td role="cell">
                <span className={styles.mobileLabel} aria-hidden="true">{copy(headers[1])}</span>
                {description}
              </td>
              <td role="cell">
                <span className={styles.mobileLabel} aria-hidden="true">{copy(headers[2])}</span>
                {href ? <a href={isUS ? localizeUSLink(href) : href} className="text-primary-600 hover:text-primary-800 underline">{copy(detail)}</a> : copy(detail)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
