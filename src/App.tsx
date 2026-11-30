import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { CollectionsPage } from './pages/CollectionsPage'
import { CollectionPage } from './pages/CollectionPage'
import { GalleryPage } from './pages/GalleryPage'
import { TreasurePage } from './pages/TreasurePage'
import { CabinetPage } from './pages/CabinetPage'
import { StoryPage } from './pages/StoryPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="collections/:slug" element={<CollectionPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="cabinet" element={<CabinetPage />} />
          <Route path="treasures/:slug" element={<TreasurePage />} />
          <Route path="story" element={<StoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
