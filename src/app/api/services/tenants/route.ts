import createParamsAPI from "@/hooks/createParamsAPI";
import { ServicesTenantListReqProps } from "@/manifest/object/interfaceProps";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
   const { searchParams } = new URL(request.url);

    const reqAttr = {
        serviceId: searchParams.get('serviceId'),
        page: searchParams.get('page'),
        size: searchParams.get('size'),
    }

    const parameter = createParamsAPI(ServicesTenantListReqProps.parameter, reqAttr);

   return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/tenant-services/tenants/list${parameter}`,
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