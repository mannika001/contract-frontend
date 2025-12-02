
export interface FormData {
  contractType: string;
  Contractor: string;
  Signee: string;
  startDate: string;
  endDate: string;
  scope: string;
  extraClauses?: string;
  tone: string;
}


export interface ContractFormProps {
  setContract: (contract: string) => void;
  goToDoc: () => void;
}

export interface LegalDocViewProps {
  contract: string;
}

export interface NavbarProps {
  active: "form" | "legalDoc";
  setActive: (tab: "form" | "legalDoc") => void;
}
