import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ServcicesDetailsContent from "@/components/services/ServicesDetailsContent"
import { Metadata } from "next";
import React from "react";
import { cookies } from 'next/headers';
import { decryptData } from "@/utils/encrypt/decryptData";
import { Token } from "@/models/Token";

import {servicesDetailsData} from "@/manifest/object/servicesProps"

export const metadata: Metadata = {
  title: "Traxify Admin",
  description:
    "Traxify admin page",
  // other metadata
};

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ServiceDetails({ params }: PageProps) {
  const { id } = await params;

  let resDataUser: servicesDetailsData | null = null

  let tenantId = '';

  const cookieStore = await cookies();

  const cookieToken = cookieStore.get("__Secure-SIDCC")?.value;

  if (cookieToken) {
    const decryptedSessionData = await decryptData(cookieToken!, process.env.NEXT_PUBLIC_SECRET_AUTH!);
    const tokenClass = new Token(JSON.parse(decryptedSessionData!).access_token);
    tenantId = tokenClass.tenantId || '';
  }


  //Fetch Data
  try {
    const apiCall = await fetch(
      `${process.env.NEXT_CURR_HOST}/api/services/${id}`,
      {
        method: "GET",
        headers:
        {
          'Content-Type': 'application/json',
          'x-tenant-id': tenantId,
        }
      }
    )

    if (apiCall.ok) {
      const res = await apiCall.json()

      const resData: servicesDetailsData = res.data;
      resDataUser = resData

    }

  } catch (e) {
    console.log(e as string)
  }

  return (
    <div>
      <PageBreadcrumb pageTitle="Service Details" />
      <div className="space-y-6">
        <ServcicesDetailsContent query={""} serviceData={resDataUser} />
      </div>
    </div>
  );
}
