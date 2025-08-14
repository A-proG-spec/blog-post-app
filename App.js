import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './Elements/Header';
import Home from './Elements/Home';
import Footer from './Elements/Footer';
import Login from './Elements/Login';
import Register from './Elements/Register';
import Write from './Elements/Write';
import Single from './Elements/Single';

function Layout({ children }) {
  const location = useLocation();

  // Pages without header
  const noHeaderRoutes = ['/login', '/register'];

  const showHeader = !noHeaderRoutes.includes(location.pathname);

  return (
    <>
      {showHeader && <Header />}
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/write" element={<Write />} />
          <Route path="/single" element={<Single />} />
          <Route path="/post/:id" element={<Single />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
