import { PricingMethodsData } from "@/models/PricingMethods";


export async function POST(request: Request) {
    const reqBody: PricingMethodsData = await request.json();

    return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/pricing-methods`,
        {
            method: "POST",
            headers: 
                {
                'Content-Type': 'application/json',
                'x-api-key': `${process.env["NEXT_PUBLIC_TENANT_API_KEY"]}`,
                'x-user-id': `${request.headers.get("x-user-id")}`
                },
            body: JSON.stringify(reqBody)
        }
    )

}