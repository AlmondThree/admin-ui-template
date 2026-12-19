import { servicesData } from "@/manifest/object/servicesProps";

export async function POST(request: Request) {
    const reqBody: servicesData = await request.json();

    return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/services`,
        {
            method: "POST",
            headers: 
                {
                'Content-Type': 'application/json',
                'x-api-key': `${process.env["NEXT_PUBLIC_TENANT_API_KEY"]}`
                },
            body: JSON.stringify(reqBody)
        }
    )

}