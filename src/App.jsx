import { useEffect } from 'react';
import Header from './components/Header';
import FirstScreen from './components/FirstScreen';
import Services from './components/Services';
import Steps from './components/Steps';
import Portfolio from './components/Portfolio';
import Advantages from './components/Advantages';
import Contacts from './components/Contacts';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      const path = document.getElementById('tracePath');
      if (!path) return;

      const rect = path.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;

      if (isVisible) {
        path.classList.add('active');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-800">
      <Header />
      <FirstScreen />
      <Services />
      <Steps />
      <Portfolio />
      <Advantages />
      <Contacts />
    </div>
  );
}

export default App;
