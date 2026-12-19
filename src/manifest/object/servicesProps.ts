export type servicesData = {
    name: string;
    description?: string;
    code: string;
    price: number;
    pricingMethods: string;
    validityPeriod: number;
    unit: string;
    serviceUrl?: string;
    serviceLogo?: string;
    isActive: boolean;
}

export type servicesDetailsData = {
    Id: string;
    name: string;
    description?: string;
    code: string;
    price: number;
    pricingMethods: string;
    validityPeriod: number;
    unit: string;
    serviceUrl?: string;
    serviceLogo?: string;
    isActive: boolean;
    createdDate: string;
    createdBy: string;
    updatedDate: string;
    updatedBy: string;
}