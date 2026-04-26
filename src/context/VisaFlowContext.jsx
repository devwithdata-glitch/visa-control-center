import { createContext, useContext, useState } from 'react';

const VisaFlowContext = createContext();

export function VisaFlowProvider({ children }) {
  const [flowData, setFlowData] = useState({
    goal: '',

    // Study Fields
    qualification: 'bachelors',
    gpa: '',
    fieldOfStudy: 'stem',
    englishScore: 'none',
    budget: 'low',

    // Work Fields
    experience: '',
    domain: 'tech',
    hasJobOffer: 'no',

    // PR Fields
    age: '',
    education: 'bachelors',
    frenchLanguage: 'none',
    hasPNP: 'no',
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
