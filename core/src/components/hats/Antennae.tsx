import React from 'react'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'

// Two antennae on stalks, the balls in the hat colour. They stop above the
// head inside the round frame.
export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]

  return (
    <g style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      {[
        'M440,245 C432,205 410,180 385,160',
        'M560,245 C568,205 590,180 615,160',
      ].map(d => (
        <React.Fragment key={d}>
          <path
            d={d}
            fill="none"
            stroke={colors.outline}
            strokeLinecap="round"
            strokeWidth="34px"
          />
          <path
            d={d}
            fill="none"
            stroke={base}
            strokeLinecap="round"
            strokeWidth="14px"
          />
        </React.Fragment>
      ))}
      {[378, 622].map(cx => (
        <React.Fragment key={cx}>
          <circle cx={cx} cy="152" r="44" fill={base} />
          <path
            d={`M${cx - 30},166 a40,40 0 0 0 58,10 a46,46 0 0 1 -58,-10Z`}
            fill={shadow}
          />
          <circle
            cx={cx}
            cy="152"
            r="44"
            fill="none"
            stroke={colors.outline}
            strokeWidth="12px"
          />
          <circle
            cx={cx - 13}
            cy="138"
            r="9"
            fill={colors.white}
            opacity={0.85}
          />
        </React.Fragment>
      ))}
    </g>
  )
}

export const Back = () => <></>

// Nothing covers the top, so tall hair rounds into a smaller dome the
// antennae rise out of.
export const hairline = () =>
  'M0,990 L0,470 L210,470 A290,290 0 0 1 790,470 L1000,470 L1000,990 Z'
