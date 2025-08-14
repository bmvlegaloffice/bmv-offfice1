export type CounselFor = 'Plaintiff' | 'Defendant' | 'Petitioner' | 'Respondent';

export interface StatusUpdate {
  id: number;
  date: string;
  stage: string;
  notes: string;
}

export interface Exhibit {
  id: number;
  name: string;
  fileType: string;
  size: number;
  hash: string;
  addedAt: string;
}

export interface Case {
  id: number;
  caseNo: string; // Case Registration Number
  caseNumber: string;
  caseYear: string;
  cnrNumber?: string;
  filingNumber?: string;
  oppositePartyName: string;
  caseType?: string;
  ourPartyName: string; // The client this office represents
  plaintiffName?: string;
  defendantName?: string;
  petitionerAdvocate?: string;
  respondentAdvocate?: string;
  status: 'Active' | 'Closed' | 'Pending' | 'Ordered';
  dateOfFiling: string;
  registrationDate?: string;
  nextHearingDate: string;
  stage: string;
  court: string;
  clientId?: number;
  counselFor: CounselFor;
  statusHistory: StatusUpdate[];
  exhibits: Exhibit[];
}

export interface Client {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface LibraryItem {
  id: number;
  type: 'Book' | 'Journal' | 'Report';
  topic: string;
  title: string;
  author: string;
  year: number;
}

export interface Hearing {
    id: number;
    caseNo: string;
    date: string;
    stage: string;
    action?: string;
}

export interface Witness {
    id: number;
    name: string;
    contact: string;
    party: 'Plaintiff' | 'Defense' | 'Neutral';
}

export interface Bill {
    id: number;
    description: string;
    date: string;
    amount: number;
}

export interface Receipt {
    id: number;
    date: string;
    amount: number;
}

export interface Account {
    clientId: number;
    bills: Bill[];
    receipts: Receipt[];
}

export enum Page {
  Dashboard = 'Dashboard',
  Cases = 'Cases',
  Clients = 'Clients',
  Hearings = 'Hearings',
  Reminders = 'Reminders',
  Library = 'Library',
  CaseStatus = 'Case Status',
  Reports = 'Reports',
  LimitationCalculator = 'Limitation Calculator',
}