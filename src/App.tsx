/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { OfflineIndicator } from './components/OfflineIndicator';
import HomeView from './components/HomeView';
import ListView from './components/ListView';
import SubmitView from './components/SubmitView';
import DetailView from './components/DetailView';
import PollingView from './components/PollingView';
import FaqView from './components/FaqView';
import StatisticsView from './components/StatisticsView';
import AdminDashboard from './components/AdminDashboard';
import PembinaDashboard from './components/PembinaDashboard';

function MainContent() {
  const { activeTab } = useApp();

  return (
    <main className="min-h-screen bg-slate-50/50">
      {activeTab === 'home' && <HomeView />}
      {activeTab === 'list' && <ListView />}
      {activeTab === 'submit' && <SubmitView />}
      {activeTab === 'detail' && <DetailView />}
      {activeTab === 'polling' && <PollingView />}
      {activeTab === 'faq' && <FaqView />}
      {activeTab === 'stats' && <StatisticsView />}
      {activeTab === 'admin-dashboard' && <AdminDashboard />}
      {activeTab === 'pembina-dashboard' && <PembinaDashboard />}
    </main>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
        <Navbar />
        <div className="flex-1">
          <MainContent />
        </div>
        <Footer />
        <Toast />
        <OfflineIndicator />
      </div>
    </AppProvider>
  );
}
