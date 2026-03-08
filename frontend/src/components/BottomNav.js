import React from 'react';
import { getLang } from '../languages';

function BottomNav({ currentScreen, navigate, langKey }) {
  const lang = getLang(langKey);

  const navItems = [
    { id: 'home', labelKey: 'home', icon: '🏠' },
    { id: 'crops', labelKey: 'crops', icon: '🌾' },
    { id: 'income', labelKey: 'income', icon: '💰' },
    { id: 'farmRent', labelKey: 'farmRent', icon: '🚜' },
    { id: 'profile', labelKey: 'profile', icon: '👤' },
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
              {lang.ui[item.labelKey]}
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
