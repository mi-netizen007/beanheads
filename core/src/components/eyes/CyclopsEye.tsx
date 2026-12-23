import React from 'react'
import { useTheme } from '../../themeContext'
import { EyeProps } from './types'

// One big eye in the middle, at the usual eye height so the brow above and
// the mouth below keep their places. Avatar gives a cyclops one brow and
// one-lens glasses (see eyebrows/Cyclops and accessories/Cyclops).
export const CyclopsEye = ({ withLashes }: EyeProps) => {
  const { skin, colors } = useTheme()

  return (
    <>
      <circle cx="503" cy="566" r="80" fill={skin.shadow} />
      <circle
        cx="500"
        cy="550"
        r="80"
        fill={colors.white}
        stroke={colors.outline}
        strokeMiterlimit={10}
        strokeWidth="12px"
      />
      <circle cx="506" cy="558" r="40" fill={colors.outline} />
      <circle cx="521" cy="540" r="13" fill={colors.white} />
      <circle cx="491" cy="576" r="5" fill={colors.white} />
      {withLashes && (
        <path
          d="M444,486 l-16,-24 M500,470 l0,-28 M556,486 l16,-24"
          fill="none"
          stroke={colors.outline}
          strokeLinecap="round"
          strokeWidth="12px"
        />
      )}
    </>
  )
}
