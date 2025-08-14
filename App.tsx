
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Cases from './components/Cases';
import Clients from './components/Clients';
import Library from './components/Library';
import Hearings from './components/Hearings';
import Reminders from './components/Reminders';
import Reports from './components/Reports';
import CaseStatus from './components/CaseStatus';
import LimitationCalculator from './components/LimitationCalculator';
import NewCaseModal from './components/NewCaseModal';
import CaseViewModal from './components/CaseViewModal';
import CoverPage from './components/CoverPage';
import { Page, Case, Client, Hearing, Exhibit } from './types';
import { MOCK_CASES, MOCK_HEARINGS, MOCK_CLIENTS } from './constants';

const App = () => {
  const [isAppEntered, setIsAppEntered] = useState(() => {
    // Show cover page only once per session
    return sessionStorage.getItem('appEntered') === 'true';
  });
  const [activePage, setActivePage] = useState<Page>(Page.Dashboard);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [caseToEdit, setCaseToEdit] = useState<Case | null>(null);
  const [caseToView, setCaseToView] = useState<Case | null>(null);
  const [preselectedCaseNoForStatus, setPreselectedCaseNoForStatus] = useState<string | null>(null);

  // Centralized state for cases, initialized from localStorage or mocks
  const [cases, setCases] = useState<Case[]>(() => {
    try {
      const storedCases = window.localStorage.getItem('bmvOfficeCases');
      if (storedCases) {
        return JSON.parse(storedCases);
      }
    } catch (error) {
      console.error('Failed to parse cases from localStorage', error);
    }
    return MOCK_CASES;
  });

  // Persist cases to localStorage whenever they change
  useEffect(() => {
    window.localStorage.setItem('bmvOfficeCases', JSON.stringify(cases));
  }, [cases]);

  // Centralized state for clients, initialized from localStorage or mocks
  const [clients, setClients] = useState<Client[]>(() => {
    try {
      const storedClients = window.localStorage.getItem('bmvOfficeClients');
      if (storedClients) {
        return JSON.parse(storedClients);
      }
    } catch (error) {
      console.error('Failed to parse clients from localStorage', error);
    }
    return MOCK_CLIENTS;
  });

  // Persist clients to localStorage whenever they change
  useEffect(() => {
    window.localStorage.setItem('bmvOfficeClients', JSON.stringify(clients));
  }, [clients]);

  // Centralized state for hearings
  const [hearings, setHearings] = useState<Hearing[]>(() => {
    try {
        const storedHearings = window.localStorage.getItem('bmvOfficeHearings');
        if (storedHearings) {
            return JSON.parse(storedHearings);
        }
    } catch (error) {
        console.error('Failed to parse hearings from localStorage', error);
    }
    return MOCK_HEARINGS;
  });

  // Persist hearings to localStorage whenever they change
  useEffect(() => {
    window.localStorage.setItem('bmvOfficeHearings', JSON.stringify(hearings));
  }, [hearings]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const pageKey = Object.keys(Page).find(key => {
          const pageValue = Page[key as keyof typeof Page];
          const pageValueLower = pageValue.replace(/\s/g, '').toLowerCase();
          return pageValueLower === hash;
      });
      
      if (pageKey) {
        setActivePage(Page[pageKey as keyof typeof Page]);
      } else if (isAppEntered) {
        // Default to dashboard if hash is invalid or empty after entering app
        setActivePage(Page.Dashboard);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial load check
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isAppEntered]);
  
  const handleEnterApp = () => {
    setIsAppEntered(true);
    sessionStorage.setItem('appEntered', 'true');
    window.location.hash = Page.Dashboard.toLowerCase();
  };

  const handleExitApp = () => {
    setIsAppEntered(false);
    sessionStorage.removeItem('appEntered');
    window.location.hash = '';
  };

  const handleNewCaseClick = () => {
    setCaseToEdit(null);
    setIsEditModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setCaseToEdit(null);
    setCaseToView(null);
  };
  
  const handleSaveCase = (savedCase: Case) => {
    setCases(prevCases => {
        const existingIndex = prevCases.findIndex(c => c.id === savedCase.id);
        if (existingIndex > -1) {
            const newCases = [...prevCases];
            newCases[existingIndex] = savedCase;
            return newCases;
        } else {
            return [...prevCases, savedCase];
        }
    });
  };
  
  const handleViewCase = (c: Case) => {
    setCaseToView(c);
  };

  const handleEditCase = (c: Case) => {
    setCaseToEdit(c);
    setIsEditModalOpen(true);
  };
  
  const handleDeleteCase = (caseToDelete: Case) => {
    if (window.confirm(`Are you sure you want to delete case ${caseToDelete.caseNo}? This action cannot be undone.`)) {
        setCases(prevCases => prevCases.filter(c => c.id !== caseToDelete.id));
    }
  };
  
  const handleSaveClient = (newClientData: Omit<Client, 'id'>) => {
    setClients(prevClients => {
        const newClient: Client = {
            id: Date.now(),
            ...newClientData
        };
        return [...prevClients, newClient];
    });
  };

  const handleNavigateToStatus = (caseNo: string) => {
    setPreselectedCaseNoForStatus(caseNo);
    const caseStatusPageValue = Page.CaseStatus.replace(/\s/g, '').toLowerCase();
    window.location.hash = caseStatusPageValue;
  };

  const handleCaseUpdate = (caseId: number, caseNo: string, updateInfo: { newStage: string; nextHearingDate: string; notes: string; }) => {
    setCases(prevCases => prevCases.map(c => {
        if (c.id === caseId) {
            const newStatusHistory = [
                ...c.statusHistory,
                {
                    id: Date.now(),
                    date: new Date().toISOString().split('T')[0],
                    stage: updateInfo.newStage,
                    notes: updateInfo.notes,
                }
            ];
            return {
                ...c,
                stage: updateInfo.newStage,
                nextHearingDate: updateInfo.nextHearingDate || c.nextHearingDate,
                statusHistory: newStatusHistory,
            };
        }
        return c;
    }));
  };

  const handleAddExhibit = (caseId: number, exhibitData: Omit<Exhibit, 'id' | 'addedAt'>) => {
    setCases(prevCases => prevCases.map(c => {
        if (c.id === caseId) {
            const newExhibit: Exhibit = {
                ...exhibitData,
                id: Date.now(),
                addedAt: new Date().toISOString(),
            };
            const exhibits = c.exhibits ? [...c.exhibits] : [];
            exhibits.push(newExhibit);
            
            return {
                ...c,
                exhibits,
            };
        }
        return c;
    }));
  };
  
  const handleNavigationHandled = () => {
      setPreselectedCaseNoForStatus(null);
  };

  const handleGoHome = () => {
    const pageValue = Page.Dashboard.replace(/\s/g, '').toLowerCase();
    window.location.hash = pageValue;
  };

  const renderPage = () => {
      switch (activePage) {
          case Page.Dashboard:
              return <Dashboard cases={cases} />;
          case Page.Cases:
              return <Cases cases={cases} onViewCase={handleViewCase} onEditCase={handleEditCase} onDeleteCase={handleDeleteCase} />;
          case Page.Clients:
              return <Clients clients={clients} onSaveClient={handleSaveClient} />;
          case Page.Hearings:
              return <Hearings cases={cases} hearings={hearings} onNavigateToStatus={handleNavigateToStatus} />;
          case Page.Reminders:
              return <Reminders cases={cases} onNavigateToStatus={handleNavigateToStatus} />;
          case Page.CaseStatus:
              return <CaseStatus cases={cases} onCaseUpdate={handleCaseUpdate} preselectedCaseNo={preselectedCaseNoForStatus} onNavigationHandled={handleNavigationHandled} onAddExhibit={handleAddExhibit} />;
          case Page.Library:
              return <Library />;
          case Page.Reports:
              return <Reports cases={cases} clients={clients} hearings={hearings} />;
          case Page.LimitationCalculator:
              return <LimitationCalculator />;
          default:
              return <Dashboard cases={cases} />;
      }
  };

  if (!isAppEntered) {
    return <CoverPage onEnter={handleEnterApp} />;
  }

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      <Sidebar activePage={activePage} setActivePage={(page) => {
        const pageValue = page.replace(/\s/g, '').toLowerCase();
        window.location.hash = pageValue;
      }} onExit={handleExitApp} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header title={activePage} onNewCaseClick={handleNewCaseClick} onGoHome={handleGoHome} />
        <div className="flex-1 overflow-y-auto">
          {renderPage()}
        </div>
      </main>
      
      <NewCaseModal
        isOpen={isEditModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveCase}
        caseToEdit={caseToEdit}
        clients={clients}
      />
      
      <CaseViewModal
        caseToView={caseToView}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default App;
