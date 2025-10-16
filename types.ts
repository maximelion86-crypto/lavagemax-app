
export enum Role {
  ADMIN = 'admin',
  EMPLOYEE = 'employee',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export enum TransactionType {
  INCOME = 'revenu',
  EXPENSE = 'dépense',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: number;
  date: string;
  vehiclePlate?: string;
  customerName?: string;
  washType?: string;
}

export interface DashboardData {
    todayIncome: number;
    todayExpenses: number;
    netProfit: number;
    recentTransactions: Transaction[];
    chartData: { name: string; revenus: number; depenses: number }[];
}

export enum Page {
    DASHBOARD = 'Tableau de bord',
    TRANSACTIONS = 'Historique',
    USERS = 'Utilisateurs'
}
