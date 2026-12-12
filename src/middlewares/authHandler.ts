import { Roles } from "@/models/Roles";
import { Token } from "@/models/Token";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import authorizationAttr from "@/manifest/json/authorizationAttr.json"
import { decryptData } from "@/utils/encrypt/decryptData";

export async function authHandler(request:NextRequest, next: () => void) {

    if(request.nextUrl.pathname.includes('api/')) {
        return next();
    }
    
    const cookieStore = await cookies();

    const encryptedSessionData = cookieStore.get('__Secure-SIDCC')?.value;

    if(encryptedSessionData) {

        const decryptedSessionData = await decryptData(encryptedSessionData!, process.env.NEXT_PUBLIC_SECRET_AUTH!);

        if(!decryptedSessionData) {
            const url = request.nextUrl.clone();
            url.pathname = '/unauthorized'
            return NextResponse.redirect(url);
        }

        const rolesClass = new Roles(authorizationAttr.mapAuthorizedRole);
        const authorizedRoles = rolesClass.getAuthorizedRoleByPath(request.nextUrl.pathname);

        const tokenClass = new Token(JSON.parse(decryptedSessionData).access_token);

        const rolesUser : string [] | undefined = await tokenClass.getRoles();

        if (rolesUser !== undefined) {
            for(const items of rolesUser!) {
                if(authorizedRoles?.includes(items)){
                    return next();
                }
            }
        }

        const url = request.nextUrl.clone();
        url.pathname = '/unauthorized'
        return NextResponse.redirect(url);

    } else {
        if(cookieStore.get('refresh_token')){
            //call by refresh token
        }

        const url = new URL(`${process.env.NEXT_PUBLIC_AUTH_UI_HOST}/signin?nextUrl=${process.env.NEXT_CURR_HOST}/api/callback?type=auth`)
        return NextResponse.redirect(url);
    }

}