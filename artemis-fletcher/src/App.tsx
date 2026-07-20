import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './harness/Sidebar';
import { PresentModeProvider } from './harness/PresentMode';
import { SlideRoute, HomeRoute } from './harness/SlideRoute';

export function App() {
  return (
    <PresentModeProvider>
      <Sidebar />
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/s/:deckId" element={<SlideRoute />} />
        <Route path="/s/:deckId/:pageIdx" element={<SlideRoute />} />
        <Route path="*" element={<HomeRoute />} />
      </Routes>
    </PresentModeProvider>
  );
}
