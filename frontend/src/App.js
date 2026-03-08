import React, { useState, useEffect } from 'react';
import './styles/kalpa.css';
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import CropScreen from './screens/CropScreen';
import IncomeScreen from './screens/IncomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import KalpaChatScreen from './screens/KalpaChatScreen';
import FarmRentScreen from './screens/FarmRentScreen';
import SettingsScreen from './screens/SettingsScreen';
import HelpScreen from './screens/HelpScreen';
import BottomNav from './components/BottomNav';
import { getFarmer, getFarms } from './services/dynamoService';

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [farmerData, setFarmerData] = useState({});
  const [langKey, setLangKey] = useState('hindi');
  const [isLoading, setIsLoading] = useState(true);

  // Load farmer data and farms when navigating to main screens
  useEffect(() => {
    const loadFarmerData = async () => {
      // Get phone from localStorage (saved during onboarding)
      const savedPhone = localStorage.getItem('kalpa_phone');
      console.log('Loading data for phone:', savedPhone);

      if (savedPhone) {
        try {
          // Get farmer profile
          const farmer = await getFarmer(savedPhone);
          if (farmer) {
            // Convert DynamoDB format to regular object
            const farmerObj = {
              name: farmer.name?.S || '',
              phone: farmer.phone?.S || '',
              village: farmer.village?.S || '',
              district: farmer.district?.S || '',
              language: farmer.language?.S || 'hindi',
              crops: farmer.crops?.S || '',
            };

            console.log('Farmer profile loaded:', farmerObj);

            // Get farms
            const farms = await getFarms(savedPhone);
            farmerObj.farms = farms;

            console.log('Farms loaded:', farms);

            // Update state
            setFarmerData(farmerObj);
            if (farmerObj.language) {
              setLangKey(farmerObj.language);
            }
          }
        } catch (error) {
          console.error('Error loading farmer data:', error);
        }
      }
      setIsLoading(false);
    };

    const mainScreens = ['home', 'crops', 'income', 'farmRent', 'profile'];
    if (mainScreens.includes(currentScreen)) {
      loadFarmerData();
    } else {
      setIsLoading(false);
    }
  }, [currentScreen]);

  const navigate = (screen) => setCurrentScreen(screen);
  const mainScreens = ['home', 'crops', 'income', 'farmRent', 'profile'];

  const renderScreen = () => {
    if (currentScreen === 'splash') {
      return <SplashScreen navigate={navigate} />;
    }
    if (currentScreen === 'welcome') {
      return <WelcomeScreen navigate={navigate} langKey={langKey} />;
    }
    if (currentScreen === 'onboarding') {
      return (
        <OnboardingScreen
          navigate={navigate}
          setFarmerData={setFarmerData}
          setLangKey={setLangKey}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'home') {
      return (
        <HomeScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'crops') {
      return (
        <CropScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'income') {
      return (
        <IncomeScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'profile') {
      return (
        <ProfileScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'kalpa') {
      return (
        <KalpaChatScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'farmRent') {
      return (
        <FarmRentScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'settings') {
      return (
        <SettingsScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    if (currentScreen === 'help') {
      return (
        <HelpScreen
          navigate={navigate}
          farmerData={farmerData}
          langKey={langKey}
        />
      );
    }
    return null;
  };

  return (
    <div className="phone-container">
      <div className="screen-wrapper">
        {renderScreen()}
        {mainScreens.includes(currentScreen) && (
          <BottomNav
            currentScreen={currentScreen}
            navigate={navigate}
            langKey={langKey}
          />
        )}
      </div>
    </div>
  );
}

export default App;
