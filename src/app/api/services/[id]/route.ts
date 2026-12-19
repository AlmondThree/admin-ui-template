import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
   const id = (await params).id;

   return fetch(
        `${process.env["NEXT_PUBLIC_TENANT_HOST"]}/api/multi-tenancy/v1/services/${id}`,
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