/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ServicesList from './components/ServicesList';
import ServiceCanvasEditor from './components/ServiceCanvasEditor';
import ServiceCanvasPresentation from './components/ServiceCanvasPresentation';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ServicesList />} />
          <Route path="new" element={<ServiceCanvasEditor isNew />} />
          <Route path="services/:id/edit" element={<ServiceCanvasEditor />} />
          <Route path="services/:id/present" element={<ServiceCanvasPresentation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
