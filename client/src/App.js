import React, { useState } from 'react';
import './App.css';
import HomePage from './components/HomePage';
import SearchPage from './components/SearchPage';
import ThemePage from './components/ThemePage';
import FinalPage from './components/FinalPage';
import ResultPage from './components/ResultPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [presentationData, setPresentationData] = useState({});

  const navigateTo = (page, data = {}) => {
    setPresentationData(prev => ({ ...prev, ...data }));
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage onNavigate={(page) => navigateTo(page)} />;
      case 'search':
        return <SearchPage onNavigate={(page, data) => navigateTo(page, data)} />;
      case 'theme':
        return <ThemePage data={presentationData} onNavigate={(page, data) => navigateTo(page, data)} />;
      case 'final':
        return <FinalPage data={presentationData} onNavigate={(page, data) => navigateTo(page, data)} />;
      case 'result':
        return <ResultPage 
          data={presentationData.generatedData || presentationData} 
          design={presentationData.design}
          onNavigate={(page) => navigateTo(page)} 
        />;
      default:
        return <HomePage onNavigate={(page) => navigateTo(page)} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
