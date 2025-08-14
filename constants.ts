
import { Case, Client, LibraryItem, Hearing, Witness, StatusUpdate, Account } from './types';

export const MOCK_CLIENTS: Client[] = [
  { id: 1, name: 'John Doe', address: '123 Main St, Anytown, USA', phone: '555-1234', email: 'john.doe@example.com' },
  { id: 2, name: 'Jane Smith', address: '456 Oak Ave, Somecity, USA', phone: '555-5678', email: 'jane.smith@example.com' },
  { id: 3, name: 'Innovate Corp', address: '789 Pine Ln, Techville, USA', phone: '555-9012', email: 'contact@innovatecorp.com' },
];

export const MOCK_CASES: Case[] = [
  { 
    id: 1, caseNo: 'OS/12/2025', caseType: 'OS', caseNumber: '12', caseYear: '2025', oppositePartyName: 'Richard Smith', ourPartyName: 'John Doe', status: 'Active', dateOfFiling: '2025-01-15', nextHearingDate: '2025-09-20', stage: 'Evidence', court: 'High Court, Madras', clientId: 1, counselFor: 'Plaintiff',
    cnrNumber: 'TNCH010012342025',
    filingNumber: 'OS-F/5/2025',
    registrationDate: '2025-01-18',
    plaintiffName: 'John Doe',
    defendantName: 'Richard Smith',
    petitionerAdvocate: 'MSLR Associates',
    respondentAdvocate: 'R. K. Legal',
    statusHistory: [
        { id: 1, date: '2025-01-15', stage: 'Filing', notes: 'Case filed with High Court.' },
        { id: 2, date: '2025-03-22', stage: 'Discovery', notes: 'Initial discovery phase completed.' },
        { id: 3, date: '2025-07-10', stage: 'Evidence', notes: 'Evidence submitted by plaintiff.' },
    ],
    exhibits: []
  },
  { 
    id: 2, caseNo: 'MCOP/20/2024', caseType: 'MCOP', caseNumber: '20', caseYear: '2024', oppositePartyName: 'Competitor LLC', ourPartyName: 'Innovate Corp', status: 'Active', dateOfFiling: '2024-01-30', nextHearingDate: '2025-10-05', stage: 'Discovery', court: 'Additional District and Sessions Court -IV, Ponneri', clientId: 3, counselFor: 'Plaintiff',
    cnrNumber: 'TNTR0F0001252024',
    filingNumber: 'MCOP/33/2024',
    registrationDate: '2024-01-30',
    plaintiffName: 'Innovate Corp',
    defendantName: 'Competitor LLC',
    petitionerAdvocate: 'MSLR Associates',
    respondentAdvocate: '',
    statusHistory: [
        { id: 1, date: '2025-03-10', stage: 'Filing', notes: 'Corporate suit filed.' },
        { id: 2, date: '2025-06-01', stage: 'Discovery', notes: 'Awaiting documents from defendant.' },
    ],
    exhibits: []
  },
  { 
    id: 3, caseNo: 'MCOP/88/2024', caseType: 'MCOP', caseNumber: '88', caseYear: '2024', oppositePartyName: 'Johnathan Smith', ourPartyName: 'Jane Smith', status: 'Closed', dateOfFiling: '2024-06-20', nextHearingDate: '-', stage: 'Judgment', court: 'Family Court, Chennai', clientId: 2, counselFor: 'Petitioner',
    cnrNumber: 'TNCH040056782024',
    filingNumber: 'FAM-F/101/2024',
    registrationDate: '2024-06-22',
    plaintiffName: 'Jane Smith',
    defendantName: 'Johnathan Smith',
    petitionerAdvocate: 'MSLR Associates',
    respondentAdvocate: 'Public Defender',
    statusHistory: [
      { id: 1, date: '2024-06-20', stage: 'Filing', notes: 'Petition filed.' },
      { id: 2, date: '2024-11-05', stage: 'Mediation', notes: 'Mediation failed.' },
      { id: 3, date: '2025-02-15', stage: 'Judgment', notes: 'Final judgment issued by the court.' },
    ],
    exhibits: []
  },
  { 
    id: 4, caseNo: 'SC/45/2025', caseType: 'SC', caseNumber: '45', caseYear: '2025', oppositePartyName: 'Prime Properties', ourPartyName: 'John Doe', status: 'Pending', dateOfFiling: '2025-07-01', nextHearingDate: '2025-09-25', stage: 'Filing', court: 'Small Causes Court, Chennai', clientId: 1, counselFor: 'Plaintiff',
    cnrNumber: 'TNCH020099112025',
    filingNumber: 'SC-F/40/2025',
    registrationDate: '2025-07-01',
    plaintiffName: 'John Doe',
    defendantName: 'Prime Properties',
    petitionerAdvocate: 'MSLR Associates',
    respondentAdvocate: '',
    statusHistory: [
        { id: 1, date: '2025-07-01', stage: 'Filing', notes: 'Case filed, pending acceptance.' },
    ],
    exhibits: []
  },
];

export const MOCK_HEARINGS: Hearing[] = [
    { id: 1, caseNo: 'MCOP/88/2024', date: '2023-04-26', stage: 'HG', action: '' },
    { id: 2, caseNo: 'MCOP/20/2024', date: '2025-08-11', stage: 'Argument', action: 'Final Arguments' },
    { id: 3, caseNo: 'OS/12/2025', date: '2025-09-20', stage: 'Evidence', action: 'Witness Examination' }
];

export const MOCK_WITNESSES: Witness[] = [
    { id: 1, name: 'Dr. Evelyn Reed', contact: '555-0101', party: 'Plaintiff' },
    { id: 2, name: 'Mark Chen', contact: '555-0102', party: 'Defense' },
    { id: 3, name: 'Samuel Jones', contact: '555-0103', party: 'Plaintiff' },
];

export const MOCK_ACCOUNTS: Account[] = [
  {
    clientId: 1, // John Doe
    bills: [
      { id: 1, description: 'Consultation Fee', date: '2025-01-20', amount: 500 },
      { id: 2, description: 'Filing Charges', date: '2025-02-10', amount: 1200 },
    ],
    receipts: [
      { id: 1, date: '2025-01-25', amount: 500 },
    ],
  },
  {
    clientId: 2, // Jane Smith
    bills: [
      { id: 3, description: 'Legal Services (June)', date: '2024-07-01', amount: 3000 },
    ],
    receipts: [
      { id: 2, date: '2024-07-15', amount: 1500 },
      { id: 3, date: '2024-08-15', amount: 1500 },
    ],
  },
  {
    clientId: 3, // Innovate Corp
    bills: [
      { id: 4, description: 'Retainer Fee', date: '2025-03-01', amount: 5000 },
      { id: 5, description: 'Expert Witness Fee', date: '2025-08-15', amount: 2500 },
    ],
    receipts: [
      { id: 4, date: '2025-03-05', amount: 5000 },
    ],
  },
];

export const MOCK_LIBRARY: LibraryItem[] = [
  { id: 1, type: 'Book', topic: 'Constitutional Law', title: 'The Constitution Explained', author: 'Dr. Lex', year: 2020 },
  { id: 2, type: 'Journal', topic: 'Corporate Law', title: 'Journal of Corporate Law - Vol. 42', author: 'Law Review', year: 2024 },
  { id: 3, type: 'Report', topic: 'Cybercrime', title: 'Annual Cybercrime Report', author: 'Govt. Agency', year: 2023 },
];
