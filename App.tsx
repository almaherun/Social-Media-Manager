import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CreateContent from './pages/CreateContent';
import Scheduling from './pages/Scheduling';
import Settings from './pages/Settings';
import PlatformGuides from './pages/PlatformGuides';
import { Page, ApiKey, SocialAccount } from './types';
import { INITIAL_SOCIAL_ACCOUNTS, MOCK_INITIAL_API_KEYS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const storedTheme = localStorage.getItem('theme');
    return (storedTheme as 'light' | 'dark') || 'dark';
  });
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);


  // Lifted state for shared access
  const [apiKeys, setApiKeys] = useState<ApiKey[]>(MOCK_INITIAL_API_KEYS);
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>(INITIAL_SOCIAL_ACCOUNTS);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const handleToggleSidebar = () => {
    setIsSidebarExpanded(prev => !prev);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'create':
        return <CreateContent apiKeys={apiKeys} />;
      case 'scheduling':
        return <Scheduling apiKeys={apiKeys} socialAccounts={socialAccounts} />;
      case 'settings':
        return (
          <Settings 
            theme={theme} 
            setTheme={setTheme} 
            onNavigate={handleNavigate}
            apiKeys={apiKeys}
            setApiKeys={setApiKeys}
            socialAccounts={socialAccounts}
            setSocialAccounts={setSocialAccounts}
          />
        );
      case 'platformGuides':
        return <PlatformGuides onNavigate={handleNavigate} />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="md:flex h-screen font-sans md:p-4 md:gap-4">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isExpanded={isSidebarExpanded}
        onToggle={handleToggleSidebar}
      />
      <main className="flex-1 bg-primary md:rounded-3xl shadow-2xl overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8 pb-20 md:pb-8 h-full">
            {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;