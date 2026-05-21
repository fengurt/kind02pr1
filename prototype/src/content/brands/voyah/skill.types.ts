export type VoyahFrameworkId = 'A' | 'B' | 'C'

export type VoyahSkillSection = {
  id: string
  title: string
  body: string
  sensitive?: boolean
}

export type VoyahFramework = {
  id: VoyahFrameworkId
  icon: string
  title: string
  useCase: string
  steps: { title: string; body: string }[]
}

export type VoyahDynamicVariable = {
  id: string
  label: string
  example: string
  agentBehavior: string
}

import type { PortraitId } from '../../../data/portraits'

export type VoyahExpert = {
  id: string
  name: string
  role: string
  portraitId: PortraitId
  frameworkId?: VoyahFrameworkId
  status: 'active' | 'standby'
  specialty: string
  greeting: string
}

export type VoyahSkillDocument = {
  meta: { brandId: string; version: string; roleTitle: string }
  persona: VoyahSkillSection
  brandProfile: VoyahSkillSection[]
  frameworks: VoyahFramework[]
  guardrails: VoyahSkillSection[]
  dynamicChecklist: { item: string; required: boolean }[]
  dynamicVariables: VoyahDynamicVariable[]
  skillRuntime: VoyahSkillSection[]
  promptTemplate: string
  activationPhrase: string
}

export type VoyahSkillPublicDocument = {
  meta: VoyahSkillDocument['meta']
  persona: { title: string; preview: string }
  brandProfile: { key: string; value: string }[]
  frameworks: {
    id: VoyahFrameworkId
    icon: string
    title: string
    useCase: string
    stepCount: number
    stepsPreview: string[]
  }[]
  guardrails: { title: string; level: 'critical' | 'standard' }[]
  dynamicChecklist: { item: string; required: boolean }[]
  dynamicVariables: { id: string; label: string; masked: boolean }[]
  skillRuntimeSummary: string
  promptTemplateMasked: string
  activationPhrase: string
  encryptedPayload: string
}
