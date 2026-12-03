import { Routes, Route } from 'react-router-dom';

import Layout from './components/layout/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';

import HomePage from './pages/HomePage';
import BrandsPage from './pages/BrandsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import BrandDetailsPage from './pages/BrandDetailsPage';
import DrinkDetailsPage from './pages/DrinkDetailsPage';
import ReviewDetailsPage from './pages/ReviewDetailsPage';

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>

                <Route path="/" element={<HomePage />} />

                <Route path="/login" element={<LoginPage />} />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/brands"
                        element={<BrandsPage />}
                    />

                    <Route
                        path="/brands/:brandId"
                        element={<BrandDetailsPage />}
                    />

                    <Route
                        path="/brands/:brandId/drinks/:drinkId"
                        element={<DrinkDetailsPage />}
                    />

                    <Route
                        path="/brands/:brandId/drinks/:drinkId/reviews/:reviewId"
                        element={<ReviewDetailsPage />}
                    />

                </Route>

                <Route path="*" element={<NotFoundPage />} />

            </Route>
        </Routes>
    );
}

export default App;