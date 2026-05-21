import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AppShell } from './components/AppShell'
import { CommandCenterPage } from './pages/CommandCenterPage'
import { CrisisPage } from './pages/CrisisPage'
import { WorkflowPage } from './pages/WorkflowPage'
import { BrandVoicePage } from './pages/BrandVoicePage'
import { IntelligencePage } from './pages/IntelligencePage'
import { MethodologyPage } from './pages/MethodologyPage'
import { BrandZonesPage } from './pages/brands/BrandZonesPage'
import { VoyahBrandPage } from './pages/brands/VoyahBrandPage'
import { VoyahCboPage } from './pages/brands/VoyahCboPage'

function DocumentLang() {
  const { i18n } = useTranslation()
  useEffect(() => {
    document.documentElement.lang = i18n.language.split('-')[0]
  }, [i18n.language])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <DocumentLang />
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<CommandCenterPage />} />
          <Route path="crisis" element={<CrisisPage />} />
          <Route path="workflow" element={<WorkflowPage />} />
          <Route path="brand-voice" element={<BrandVoicePage />} />
          <Route path="intelligence" element={<IntelligencePage />} />
          <Route path="methodology" element={<MethodologyPage />} />
          <Route path="brands" element={<BrandZonesPage />} />
          <Route path="brands/voyah" element={<VoyahBrandPage />} />
          <Route path="brands/voyah/cbo" element={<VoyahCboPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
