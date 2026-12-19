export type ManifestType = {
    id: string,
    endpoint: string,
    parameter: string[],
    responseField: string[]
}

export type StandardListReqParam = {
    q: string | undefined | null,
    page: number | string | undefined | null,
    size: number | string | undefined | null
}

export type StandardListResponse = {
    status: boolean,
    pages: {
        page: number | undefined | null,
        size: number | undefined | null,
        total_data: number | undefined | null,
        last_page: number | undefined | null
    },
    data: object[]
}

export const StandardListProps = {
    id: "StandardListProps",
    endpoint: null,
    parameter: ['q', 'page', 'size'],
    responseField: ['status', 'pages', 'data']
}

export type ServicesListReqParam = {
    code: string | undefined | null,
    ordered: string | undefined | null,
    name: string | undefined | null,
    pricingMethods: string | undefined | null,
    page: number | string | undefined | null,
    size: number | string | undefined | null
}

export const ServicesListReqProps = {
    id: "ServicesListReqProps",
    endpoint: null,
    parameter: ['code', 'ordered', 'name', 'pricingMethods', 'page', 'size'],
    responseField: ['status', 'pages', 'data']
}

export const ServicesTenantListReqProps = {
    id: "ServicesTenantListReqProps",
    endpoint: null,
    parameter: ['serviceId', 'page', 'size'],
    responseField: ['isSuccess', 'message', 'pages', 'data']
}

export const TenantServicesListReqProps = {
    id: "TenantServicesListReqProps",
    endpoint: null,
    parameter: ['serviceId', 'tenantId', 'isActive', 'page', 'size'],
    responseField: ['isSuccess', 'message', 'pages', 'data']
}