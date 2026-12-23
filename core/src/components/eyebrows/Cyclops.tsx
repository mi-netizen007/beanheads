import React from 'react'
import { useTheme } from '../../themeContext'

// One brow for the cyclops eye, in the mood of each two-eyed brow.
const brow = (d: string) => () => {
  const { colors } = useTheme()

  return (
    <path
      d={d}
      fill="none"
      stroke={colors.outline}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="22px"
    />
  )
}

export const cyclopsEyebrows = {
  raised: brow('M430,450 Q500,416 570,450'),
  leftLowered: brow('M430,448 Q500,422 570,436'),
  serious: brow('M434,440 L566,440'),
  angry: brow('M430,424 L500,452 L570,424'),
  concerned: brow('M430,452 L500,424 L570,452'),
}
