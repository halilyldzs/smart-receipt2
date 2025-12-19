export enum AccountType {
  PERSONAL = 'personal',
  FAMILY = 'family',
}

export const ACCOUNT_TYPE_OPTIONS = [
  { label: 'Personal', value: AccountType.PERSONAL },
  { label: 'Family', value: AccountType.FAMILY },
] as const;

export interface RegisterData {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  accountType: AccountType;
}