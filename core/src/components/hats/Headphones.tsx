import React from 'react'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'

// Headphones: a padded band over the hair and oval cups over the ears. The
// band clears the hair under it (its `top`); taller hair is also wider, so
// the cups move out with it.
const HEAD_TOP = 220

const fit = (hairTop = HEAD_TOP) => ({
  top: Math.min(hairTop, HEAD_TOP) - 24,
  side: hairTop < 215 ? 196 : 214,
})

const band = ({ top, side }: { top: number; side: number }) =>
  `M${side + 6},500 C${side - 6},${top + 160} ${side +
    110},${top} 500,${top} ` +
  `C${1000 - side - 110},${top} ${1000 - side + 6},${top + 160} ${1000 -
    side -
    6},500`

// Tall hair tucks under the band rather than being cut level.
export const hairline = (hairTop?: number) =>
  `M0,990 L0,500 ${band(fit(hairTop)).replace(/^M/, 'L')} L1000,500 L1000,990 Z`

const Cup = ({
  side,
  base,
  shadow,
  transform,
}: {
  side: number
  base: string
  shadow: string
  transform?: string
}) => {
  const { colors } = useTheme()

  return (
    <g transform={transform}>
      <ellipse cx={side} cy="548" rx="52" ry="78" fill={base} />
      <ellipse cx={side - 16} cy="548" rx="30" ry="66" fill={shadow} />
      <ellipse
        cx={side}
        cy="548"
        rx="52"
        ry="78"
        fill="none"
        stroke={colors.outline}
        strokeWidth="12px"
      />
      <ellipse cx={side + 40} cy="548" rx="18" ry="58" fill={colors.outline} />
      <path
        d={`M${side - 6},512 C${side - 22},532 ${side - 22},564 ${side -
          6},584`}
        fill="none"
        stroke={colors.white}
        strokeLinecap="round"
        strokeWidth="8px"
        opacity={0.45}
      />
    </g>
  )
}

export const Front = ({ color, hairTop }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]
  const { top, side } = fit(hairTop)
  const d = band({ top, side })

  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth="40px"
      />
      <path
        d={d}
        fill="none"
        stroke={base}
        strokeLinecap="round"
        strokeWidth="20px"
      />
      <Cup side={side} base={base} shadow={shadow} />
      <Cup
        side={side}
        base={base}
        shadow={shadow}
        transform="translate(1000 0) scale(-1 1)"
      />
    </>
  )
}

export const Back = () => <></>
