export interface dataTenant {
  id: string;
  name: string;
  shortName: string;
  address: string;
  country: string;
  industrySector: string;
  email: string;
  contact: string;
  adminAccount: string;
  isActive: string,
  createdDate: string
}

export interface tenantServices {
    id: string;
    tenantId: string;
    serviceId: string;
    expiredDate: string;
    isActive: boolean;
    createdDate: string;
    createdBy: string;
    updatedDate: string | null;
    updatedBy: string | null;
}