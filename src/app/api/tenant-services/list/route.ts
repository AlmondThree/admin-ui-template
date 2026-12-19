import createParamsAPI from "@/hooks/createParamsAPI";
import { TenantServicesListReqProps } from "@/manifest/object/interfaceProps";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const reqAttr = {
        serviceId: searchParams.get('serviceId'),
        tenantId: searchParams.get('tenantId'),
        isActive: searchParams.get('isActive'),
        page: searchParams.get('page'),
        size: searchParams.get('size'),
    }

    const parameter = createParamsAPI(TenantServicesListReqProps.parameter, reqAttr);

    return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/tenant-services/list${parameter}`,
        {
        method: "GET",
        headers: 
            {
            'Content-Type': 'application/json',
            'x-api-key': `${process.env["NEXT_PUBLIC_TENANT_API_KEY"]}`
            },
        }
    )

}