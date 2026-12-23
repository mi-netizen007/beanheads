import React from 'react'
import { useTheme } from '../../themeContext'
import { EyeProps } from './types'

// A level almond with no lid crease and a firmer upper lash line.
const upper = 'M262,556 C290,516 378,510 414,546'
const lower = ' C384,584 296,590 262,556'

const Eye = ({ withLashes, transform }: EyeProps & { transform?: string }) => {
  const { skin, colors } = useTheme()

  return (
    <g transform={transform}>
      <path
        d={`${upper}${lower}Z`}
        transform="translate(3 16)"
        fill={skin.shadow}
      />
      <path d={`${upper}${lower}Z`} fill={colors.white} />
      <circle cx="340" cy="553" r="28" fill={colors.outline} />
      <circle cx="351" cy="542" r="9" fill={colors.white} />
      <path
        d={`M414,546${lower}`}
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth="10px"
      />
      <path
        d={upper}
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth="14px"
      />
      {withLashes && (
        <path
          d="M404,536 l18,-14 M412,546 l22,-6"
          fill="none"
          stroke={colors.outline}
          strokeLinecap="round"
          strokeWidth="9px"
        />
      )}
    </g>
  )
}

export const MonolidEyes = ({ withLashes }: EyeProps) => (
  <>
    <Eye withLashes={withLashes} />
    <Eye withLashes={withLashes} transform="translate(1000 0) scale(-1 1)" />
  </>
)
