
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import FundraiserDetails from './pages/FundraiserDetails';
import AdminDashboard from './pages/AdminDashboard';
import StartFundraiser from './pages/StartFundraiser';
import FundraiserSuccess from './pages/FundraiserSuccess';
import Profile from './pages/Profile';
import LearnMore from './pages/LearnMore';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="start" element={<StartFundraiser />} />
          <Route path="success" element={<FundraiserSuccess />} />
          <Route path="fundraiser/:id" element={<FundraiserDetails />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="learn-more" element={<LearnMore />} />
          {/* Catch-all for demonstration */}
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
