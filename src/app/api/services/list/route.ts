import createParamsAPI from "@/hooks/createParamsAPI";
import { ServicesListReqProps, StandardListProps } from "@/manifest/object/interfaceProps";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const reqAttr = {
        code: searchParams.get('code'),
        ordered: searchParams.get('ordered'),
        name: searchParams.get('name'),
        pricingMethods: searchParams.get('pricingMethods'),
        page: searchParams.get('page'),
        size: searchParams.get('size'),
    }

    const parameter = createParamsAPI(ServicesListReqProps.parameter, reqAttr);

    return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/services/list${parameter}`,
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