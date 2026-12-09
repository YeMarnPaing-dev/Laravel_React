
import {BrowserRouter,Routes,Route,NavLink,Navigate} from 'react-router-dom';

import ProductPage from './pages/ProductPage';
import UserPage from './pages/UserPage';

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <nav className="navbar">
                    <div className="nav-brand">
                        <div className="brand-icon">M</div>
                        <span>Management System</span>
                    </div>
                    <div className="nav-links">
                        <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                            <span>📦</span>
                            Products
                        </NavLink>
                        <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                            <span>👥</span>
                            Users
                        </NavLink>
                    </div>
                </nav>
                <main className="container">
                    <Routes>
                        <Route
                            path="/"
                            element={<Navigate to="/products" replace />}
                        />
                        <Route
                            path="/products"
                            element={<ProductPage />}
                        />
                        <Route
                            path="/users"
                            element={<UserPage />}
                        />
                    </Routes>
                </main>

            </div>
        </BrowserRouter>
    );
}

export default App;
