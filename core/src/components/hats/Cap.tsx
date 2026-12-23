import React from 'react'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'

// Baseball cap, front view: panelled crown with a button, curved visor.
const crown =
  'M222,440 C214,290 340,178 500,178 C660,178 786,290 778,440 C690,410 310,410 222,440 Z'
const visor =
  'M222,440 C310,410 690,410 778,440 C820,452 822,494 778,500 C690,478 310,478 222,500 C178,494 180,452 222,440 Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]

  return (
    <g style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <path d={crown} fill={base} />
      <path
        d="M500,182 C466,250 456,340 460,416 M500,182 C534,250 544,340 540,416"
        fill="none"
        stroke={shadow}
        strokeWidth="10px"
      />
      <path
        d="M610,200 C715,240 772,330 774,428 C752,421 728,416 706,414 C704,330 668,250 610,200 Z"
        fill={shadow}
      />
      <path
        d={crown}
        fill="none"
        stroke={colors.outline}
        strokeMiterlimit={10}
        strokeWidth="12px"
      />
      <path d={visor} fill={base} />
      <path
        d="M226,490 C310,470 690,470 774,490 C756,498 712,490 690,487 C600,478 400,478 310,487 C288,490 244,498 226,490 Z"
        fill={shadow}
      />
      <path
        d={visor}
        fill="none"
        stroke={colors.outline}
        strokeMiterlimit={10}
        strokeWidth="12px"
      />
      <circle
        cx="500"
        cy="178"
        r="20"
        fill={base}
        stroke={colors.outline}
        strokeWidth="10px"
      />
    </g>
  )
}

export const Back = () => <></>
