import type { VoyahSkillPublicDocument } from './skill.types'
import publicJson from './skill.public.json'

export const voyahSkillPublic = publicJson as VoyahSkillPublicDocument

export function decodeVoyahSkillPublic(encoded = voyahSkillPublic.encryptedPayload): Omit<
  VoyahSkillPublicDocument,
  'encryptedPayload'
> {
  const json =
    typeof atob !== 'undefined'
      ? decodeURIComponent(
          Array.from(atob(encoded), (c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''),
        )
      : encoded
  return typeof json === 'string' ? (JSON.parse(json) as Omit<VoyahSkillPublicDocument, 'encryptedPayload'>) : json
}
