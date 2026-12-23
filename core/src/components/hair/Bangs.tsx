import React from 'react'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'

// Straight hair to the shoulders with a blunt fringe.
export const Back = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()

  return (
    <path
      d="M500,212 C330,212 214,320 214,480 V800 Q214,840 254,840 H746 Q786,840 786,800 V480 C786,320 670,212 500,212 Z"
      fill={colors.hair[hairColor].base}
      stroke={colors.outline}
      strokeMiterlimit={10}
      strokeWidth="12px"
    />
  )
}

const fringe =
  'M236,470 C236,320 350,222 500,222 C650,222 764,320 764,470 L764,660 C752,640 742,560 736,452 ' +
  'C690,446 600,442 500,442 C400,442 310,446 264,452 C258,560 248,640 236,660 Z'

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.hair[hairColor]

  return (
    <>
      <path d={fringe} fill={base} />
      <path
        d="M330,300 C360,360 370,410 372,440 M500,250 C505,320 505,400 502,440 M670,300 C640,360 630,410 628,440"
        fill="none"
        stroke={shadow}
        strokeLinecap="round"
        strokeWidth="10px"
      />
      <path
        d={fringe}
        fill="none"
        stroke={colors.outline}
        strokeMiterlimit={10}
        strokeWidth="12px"
      />
    </>
  )
}

export const hatScale = 1.08

// How high the hair reaches under a hat, for hats that sit around it.
export const top = 212
