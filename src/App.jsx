import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { useTheme, useLang } from './hooks';

const Landing = lazy(() => import('./pages/Landing'));
const Auth = lazy(() => import('./pages/Auth'));
const Products = lazy(() => import('./pages/Products'));
const Stores = lazy(() => import('./pages/Stores'));
const StoreDetail = lazy(() => import('./pages/StoreDetail'));
const CreateStore = lazy(() => import('./pages/CreateStore'));

function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-on-surface-variant font-jakarta text-sm">Loading...</span>
      </div>
    </div>
  );
}

function AppInitializer() {
  useTheme();
  useLang();
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInitializer />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route element={<MainLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/products" element={<Products />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/stores/:id" element={<StoreDetail />} />
            <Route path="/create-store" element={<CreateStore />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}