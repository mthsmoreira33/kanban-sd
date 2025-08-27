import type { TechCompanyKey } from "./keys";

export type TechCompany = {
  key: TechCompanyKey;
  name: string;
  color: string;
};

export type TechCompanies = {
  [key in TechCompanyKey]: TechCompany;
};
