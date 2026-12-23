import React from 'react'
import { useTheme } from '../../themeContext'

// One-lens versions of the glasses for the cyclops eye.
const Lens = ({ cy, r, width }: { cy: number; r: number; width: number }) => {
  const { colors } = useTheme()
  const glint =
    `M${500 - r * 0.55},${cy + r * 0.75} L${500 + r * 0.75},${cy - r * 0.55} ` +
    `A${r},${r} 0 0 0 ${500 + r * 0.55},${cy - r * 0.78} L${500 -
      r * 0.78},${cy + r * 0.55} ` +
    `A${r},${r} 0 0 0 ${500 - r * 0.55},${cy + r * 0.75} Z`

  return (
    <>
      <circle cx="500" cy={cy} r={r} fill={colors.white} opacity={0.2} />
      <path d={glint} fill={colors.white} opacity={0.4} />
      <circle
        cx="500"
        cy={cy}
        r={r}
        fill="none"
        stroke={colors.outline}
        strokeWidth={`${width}px`}
      />
    </>
  )
}

const glasses = ({ r, width }: { r: number; width: number }) => () => {
  const { colors } = useTheme()
  const arm = 500 - r

  return (
    <>
      <path
        d={`M${arm},546 L240,520 M${1000 - arm},546 L760,520`}
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={`${width}px`}
      />
      <Lens cy={550} r={r} width={width} />
    </>
  )
}

const Shades = () => {
  const { colors } = useTheme()

  return (
    <>
      <path
        d="M390,530 L238,510 M610,530 L762,510"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth="20px"
      />
      <path
        d="M388,486 H612 C622,560 588,632 500,632 C412,632 378,560 388,486 Z"
        fill={colors.outline}
        opacity={0.95}
      />
      <path
        d="M436,610 L556,494 L588,494 L466,620 Z"
        fill={colors.white}
        opacity={0.25}
      />
    </>
  )
}

export const cyclopsAccessories = {
  roundGlasses: glasses({ r: 98, width: 20 }),
  tinyGlasses: glasses({ r: 92, width: 10 }),
  shades: Shades,
}
