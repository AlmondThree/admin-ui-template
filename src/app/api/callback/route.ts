import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {encryptData} from "@/utils/encrypt/encryptData";

export async function GET(request:Request) {
    const { searchParams } = new URL(request.url);

    switch (searchParams.get('type')) {
        case 'auth':

            const bodyRequest = {
                grant_type: "authorization_code",
                code: searchParams.get('code'),
                isKeepLogin: searchParams.get('iskeeplogin'),
            }
            
            const cookieStore = await cookies();

            try {
                const getAccessToken = await fetch (
                    `${process.env["NEXT_PUBLIC_AUTH_UI_HOST"]}/api/authorization`,
                    {
                        method: "POST",
                        headers: 
                            {
                            'Content-Type': 'application/json',
                            },
                        body: JSON.stringify(bodyRequest)
                    }, 
                )

                if (getAccessToken.ok) {
                    cookieStore.delete('authorization_code')
                    const dataToken = await getAccessToken.json();

                    const rawSessionData = {
                        access_token: dataToken.access_token,
                        isLoggedIn: (dataToken.access_token) ? true : false,
                    }

                    const encryptedAccessToken = await encryptData(JSON.stringify(rawSessionData), process.env.NEXT_PUBLIC_SECRET_AUTH!);
                    cookieStore.set({
                        name: '__Secure-SIDCC',
                        value: encryptedAccessToken,
                        httpOnly: true,
                        secure: true,
                        maxAge: 7200
                    })
                    if (dataToken.access_token) {
                        const encryptedRefreshToken = await encryptData(dataToken.refresh_token, process.env.NEXT_PUBLIC_SECRET_AUTH!);
                        if(dataToken.refresh_token) {
                            cookieStore.set({
                                name: '__Secure-RFRSH',
                                value: encryptedRefreshToken,
                                httpOnly: true,
                                secure: true,
                                maxAge: 7200
                            })
                        }
                    } else {
                        redirect('/unauthorized')
                    }
                }

            } catch (error) {
                console.log(error as string)
                redirect('/unauthorized')
            }

            redirect('/');
    
        default:
            redirect('/not-foud')
            break;
    }
}