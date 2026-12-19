import { PricingMethodsData } from "@/models/PricingMethods";

export async function PUT(request: Request, { params }: { params: Promise<{ code: string }> }) {

    const code = (await params).code;

    const reqBody: PricingMethodsData = await request.json();

    return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/pricing-methods/${code}`,
        {
            method: "PUT",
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