import React from 'react';
import { getLang } from '../languages';

function BottomNav({ currentScreen, navigate, langKey }) {
  console.log('🔍 BottomNav received langKey:', langKey);
  const lang = getLang(langKey);
  console.log('🔍 home label:', lang.ui.home);

  const navItems = [
    { id: 'home', label: lang.ui.home, icon: '🏠' },
    { id: 'crops', label: lang.ui.crops, icon: '🌾' },
    { id: 'income', label: lang.ui.income, icon: '💰' },
    { id: 'profile', label: lang.ui.profile, icon: '👤' },
  ];

  return (
    <div style={styles.container}>
      {navItems.map((item) => {
        const isActive = currentScreen === item.id;
        return (
          <div
            key={item.id}
            style={styles.navItem}
            onClick={() => navigate(item.id)}
          >
            <span style={styles.icon}>{item.icon}</span>
            <span
              style={{
                ...styles.label,
                color: isActive ? '#2E7D32' : '#888',
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: 430,
    background: 'white',
    borderTop: '1px solid #e8e8e8',
    display: 'flex',
    padding: '8px 0 16px',
    zIndex: 100,
    boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
  },
  navItem: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    cursor: 'pointer',
    padding: '4px 0',
  },
  icon: { fontSize: 22 },
  label: { fontSize: 11 },
};

export default BottomNav;
