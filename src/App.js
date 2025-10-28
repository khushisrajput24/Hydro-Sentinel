import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// NOTE: These imports assume you moved your files into the src directory
import Layout from './layout/layout';
// Import Page Components (assuming they are now in src/pages/)
import Dashboard from './pages/Dashboard';
import Consumption from './pages/Consumption';
import Quality from './pages/Quality';
import Alert from './pages/Alert';
import Setting from './pages/Setting';


// This App component will now set up the main routing for your application.
function App() {
  return (
    // The Router is required for navigation between pages
    <Router>
      {/* Layout component will likely contain the sidebar/header and wrap all pages */}
      <Layout>
        <Routes>
          {/* Define routes based on the file names you have */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/consumption" element={<Consumption />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/alert" element={<Alert />} />
          <Route path="/setting" element={<Setting />} />
          {/* Add a fallback route for 404s */}
          <Route path="*" element={<h1>404: Page Not Found.</h1>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
