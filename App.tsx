
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { BlogList } from './pages/BlogList';
import { PostDetail } from './pages/PostDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { PostEditor } from './pages/admin/Editor';
import { AdminSettings } from './pages/admin/Settings';

const RootLayout: React.FC = () => (
  <Layout>
    <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/blog" element={<BlogList />} />
       <Route path="/post/:id" element={<PostDetail />} />
       <Route path="/about" element={<About />} />
       <Route path="/contact" element={<Contact />} />
    </Routes>
  </Layout>
);

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/editor" element={<PostEditor />} />
        <Route path="/admin/editor/:id" element={<PostEditor />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/*" element={<RootLayout />} />
      </Routes>
    </Router>
  );
};

export default App;
