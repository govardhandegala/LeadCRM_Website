import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePageMain from './Pages/HomePageMain';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePageMain />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
