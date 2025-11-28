import './App.css';
import Login from './components/Login.tsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute.tsx';
import { Expenses } from './components/Expenses.tsx';
import CatalogPage from './components/CatalogPage.tsx';
import CheckoutPage from './components/CheckoutPage.tsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/tax-catalog" element={<CatalogPage />} />
        <Route path="/checkout/:productId" element={<CheckoutPage />} />
        <Route element={<PrivateRoute />}>
          <Route path='/expenses' element={<Expenses/>} />
        </Route>
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;