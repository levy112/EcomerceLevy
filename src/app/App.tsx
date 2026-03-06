import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { HomePage } from '../pages/home/ui/HomePage';
import { CatalogPage } from '../pages/catalog/ui/CatalogPage';
import { ProductDetailsPage } from '../pages/product/ui/ProductDetailsPage';
import { ProfilePage } from '../pages/profile/ui/ProfilePage';
import { OrdersPage } from '../pages/profile/ui/OrdersPage';

export const App: React.FC = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="catalog" element={<CatalogPage />} />
                    <Route path="product/:id" element={<ProductDetailsPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="orders" element={<OrdersPage />} />
                    {/* Default fallback */}
                    <Route path="*" element={<HomePage />} />
                </Route>
            </Routes>
        </HashRouter>
    );
};
