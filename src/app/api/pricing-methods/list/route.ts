import createParamsAPI from "@/hooks/createParamsAPI";
import { StandardListProps, StandardListReqParam } from "@/manifest/object/interfaceProps";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const reqAttr: StandardListReqParam = {
        q: searchParams.get('q'),
        page: searchParams.get('page'),
        size: searchParams.get('size')
    }

    const parameter = createParamsAPI(StandardListProps.parameter, reqAttr);

    return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/pricing-methods/list${parameter}`,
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