import React from 'react'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'

// Cowboy hat with the brim in perspective: its far edge shows behind the
// crown, its near edge dips in front of the forehead, and the sides curl up.
// The crown has one soft centre dent and a band in the shadow tone.
const brim =
  'M146,292 C186,274 330,262 500,262 C670,262 814,274 854,292 C870,372 760,446 500,446 C240,446 130,372 146,292 Z'
const crown =
  'M322,372 C312,300 318,224 350,190 C380,164 446,168 500,196 C554,168 620,164 650,190 C682,224 688,300 678,372 C600,398 400,398 322,372 Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]

  return (
    <g style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <path d={brim} fill={base} />
      <path
        d="M206,318 C260,296 380,288 500,288 C620,288 740,296 794,318 C740,350 620,374 500,374 C380,374 260,350 206,318 Z"
        fill={shadow}
        opacity={0.55}
      />
      <path d={crown} fill={base} />
      <path
        d="M500,196 C492,250 490,310 494,384"
        fill="none"
        stroke={shadow}
        strokeLinecap="round"
        strokeWidth="14px"
      />
      <path
        d="M628,182 C668,212 684,290 676,370 C664,376 652,380 640,382 C648,300 646,232 628,182 Z"
        fill={shadow}
      />
      <path
        d="M320,334 C420,360 580,360 680,334 L679,370 C580,396 420,396 321,370 Z"
        fill={shadow}
      />
      <path
        d="M320,334 C420,360 580,360 680,334"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth="8px"
      />
      <path
        d={crown}
        fill="none"
        stroke={colors.outline}
        strokeMiterlimit={10}
        strokeWidth="12px"
      />
      <path
        d="M146,292 C130,372 240,446 500,446 C760,446 870,372 854,292 C842,350 740,420 500,422 C260,420 158,350 146,292 Z"
        fill={shadow}
      />
      <path
        d={brim}
        fill="none"
        stroke={colors.outline}
        strokeMiterlimit={10}
        strokeWidth="12px"
      />
    </g>
  )
}

export const Back = () => <></>
