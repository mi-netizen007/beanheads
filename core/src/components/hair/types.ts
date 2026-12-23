import { colors } from '../../theme'

export interface HairProps {
  hairColor: keyof typeof colors.hair
  hasHat?: boolean
  // What the hat leaves of tall hair, from the hat's `hairline` export.
  hatHairline?: string
}
