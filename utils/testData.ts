import data from '../data/test-data.json';
import { requireEnv, uniqueSuffix } from './helpers';

/** Credentials come from the environment only; nothing is hardcoded. */
export const credentials = {
  get username(): string {
    return requireEnv('ORANGEHRM_USERNAME');
  },
  get password(): string {
    return requireEnv('ORANGEHRM_PASSWORD');
  },
};

export const testData = data;

export interface EmployeeData {
  firstName: string;
  middleName: string;
  lastName: string;
}

/** Unique employee so tests never collide with shared demo data. */
export function newEmployee(): EmployeeData {
  return {
    firstName: `${data.employee.firstNamePrefix}${uniqueSuffix()}`,
    middleName: data.employee.middleName,
    lastName: data.employee.lastName,
  };
}

export interface CandidateData {
  firstName: string;
  lastName: string;
  email: string;
}

export function newCandidate(): CandidateData {
  const suffix = uniqueSuffix();
  return {
    firstName: `${data.candidate.firstNamePrefix}${suffix}`,
    lastName: data.candidate.lastName,
    email: `qa.${suffix}@${data.candidate.emailDomain}`,
  };
}
