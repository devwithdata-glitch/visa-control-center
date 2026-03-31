import { createContext, useContext, useState } from 'react';

const VisaFlowContext = createContext();

export function VisaFlowProvider({ children }) {
  const [flowData, setFlowData] = useState({
    goal: '',
    
    // Study Fields
    qualification: 'bachelors',
    gpa: '',
    englishTest: 'none',
    
    // Work Fields
    experience: '',
    domain: 'tech',
    englishLevel: 'intermediate',
    
    // PR Fields
    age: '',
    education: 'bachelors',
    englishScore: 'moderate'
  });

  const updateFlowData = (newData) => {
    setFlowData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <VisaFlowContext.Provider value={{ flowData, updateFlowData }}>
      {children}
    </VisaFlowContext.Provider>
  );
}

export function useVisaFlow() {
  const context = useContext(VisaFlowContext);
  if (!context) {
    throw new Error('useVisaFlow must be used within a VisaFlowProvider');
  }
  return context;
}
