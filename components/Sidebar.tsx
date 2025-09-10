import React from 'react';
import { Page } from '../types';
import { 
    DashboardIcon, CreateIcon, SettingsIcon,
    DashboardIconFilled, CreateIconFilled, SettingsIconFilled,
    CalendarIcon, CalendarIconFilled, SidebarToggleIcon
} from './icons/Icons';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isExpanded: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, isExpanded, onToggle }) => {
    const navItems = [
        { id: 'dashboard', label: 'التحكم', icon: <DashboardIcon />, iconFilled: <DashboardIconFilled /> },
        { id: 'create', label: 'إنشاء', icon: <CreateIcon />, iconFilled: <CreateIconFilled /> },
        { id: 'scheduling', label: 'الجدولة', icon: <CalendarIcon />, iconFilled: <CalendarIconFilled /> },
        { id: 'settings', label: 'الإعدادات', icon: <SettingsIcon />, iconFilled: <SettingsIconFilled /> },
      ];

  const NavLinks = () => (
    <nav className="flex-grow">
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onNavigate(item.id as Page)}
              title={item.label}
              className={`w-full flex items-center p-3 my-1 text-right rounded-lg transition-all duration-200 ease-in-out group ${
                isExpanded ? 'justify-start' : 'justify-center'
              } ${
                currentPage === item.id
                  ? 'bg-accent/10 text-accent font-bold'
                  : 'text-text-secondary hover:bg-secondary hover:text-text-primary'
              }`}
            >
              <div className={`transition-transform duration-200 ${currentPage === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                {currentPage === item.id ? item.iconFilled : item.icon}
              </div>
              <span className={`mr-4 overflow-hidden whitespace-nowrap transition-all duration-200 ease-in-out ${isExpanded ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'}`}>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Sidebar for Desktop */}
      <aside className={`hidden md:flex flex-col bg-primary rounded-3xl shadow-2xl transition-all duration-300 ease-in-out ${isExpanded ? 'w-64 p-4' : 'w-16 p-3'}`}>
        <button
            onClick={onToggle}
            className={`mb-4 p-2 rounded-full hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all duration-300 ${isExpanded ? 'self-end' : 'self-center'}`}
            aria-label={isExpanded ? 'طي الشريط الجانبي' : 'توسيع الشريط الجانبي'}
        >
            <SidebarToggleIcon className={`w-6 h-6 text-text-secondary transition-transform duration-300 ${isExpanded ? '' : 'rotate-180'}`} />
        </button>
        
        <NavLinks />
      </aside>

      {/* Bottom Navigation for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-secondary border-t border-border-color/50 shadow-[0_-2px_15px_rgba(0,0,0,0.2)] z-50">
          <nav className="flex justify-around items-center h-16">
              {navItems.map((item) => (
              <button
                  key={item.id}
                  onClick={() => onNavigate(item.id as Page)}
                  className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 focus:outline-none ${
                  currentPage === item.id ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  }`}
                  aria-label={item.label}
                  aria-current={currentPage === item.id}
              >
                  {currentPage === item.id ? item.iconFilled : item.icon}
                  <span className="text-xs mt-1 font-medium">{item.label}</span>
              </button>
              ))}
          </nav>
      </div>
    </>
  );
};

export default Sidebar;