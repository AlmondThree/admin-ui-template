"use client"

import { useEffect, useState } from "react";
import TableLoadingSkeleton from "../tables/TableLoadingSkeleton";
import ComponentCard from "../common/ComponentCard";
import Pagination from "../tables/Pagination";
import DynamicTableRowAction, { ActionComponentProps } from "../tables/DynamicTableRowAction";
import MiniComponentCard from "../common/MiniComponentCard";

import { servicesDetailsData } from "@/manifest/object/servicesProps"
import { tenantServices } from "@/models/Tenants";

type paginationPropsLogs = {
  currPage: number,
  totalPage: number,
  size: number
}

interface ServiceListProp {
  query: string;
  serviceData: servicesDetailsData | null;
}

const ButtonCustom: React.FC<ActionComponentProps<tenantServices>> = ({ onClick }) => (
  <button onClick={onClick}>Delete</button>
);

const ServcicesDetailsContent: React.FC<ServiceListProp> = ({ query, serviceData }) => {
  const [dataTenant, setDataTenant] = useState<tenantServices[]>([]);
  const [isDataFound, setIsDataFound] = useState<boolean>(true);
  const [fetchStatus, setFetchStatus] = useState<boolean>(false);
  const [pageInfo, setPageInfo] = useState<paginationPropsLogs>({
    currPage: 1,
    totalPage: 10,
    size: 10
  });

  const { currPage, size } = pageInfo;

  useEffect(() => {
    async function fetchData() {

      const apiCall = await fetch(
        `/api/tenant-services/list?serviceId=${serviceData?.Id}&page=${currPage}&size=${size}`,
        {
          method: "GET",
          headers: { 'Content-Type': 'application/json' }
        }
      );

      if (apiCall.ok) {
        const res = await apiCall.json();
        const rawData: tenantServices[] = res.data;

        if (rawData && rawData.length > 0) {
          setDataTenant(rawData);
          
          setPageInfo(prev => ({
            ...prev,
            totalPage: res.pages.totalPage!
          }));
          setIsDataFound(true);
        } else {
          setIsDataFound(false);
        }

        setFetchStatus(true);
      }
    }

    fetchData();

  }, [currPage, size, query]);

  const onPageChange = (pageNumber: number) => {
    setPageInfo({ ...pageInfo, currPage: pageNumber })
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {/* {isLoading && <Loading />} */}

      {serviceData ? 
      <div>
          <ComponentCard title={"Detail Service - General"}>
          <div className="grid grid-cols-2 grid-rows-3 gap-4">
            <div className="row-start-1">
              <MiniComponentCard title={"Id Service"} description={serviceData!.Id} />
            </div>
            <div className="row-start-2">
              <MiniComponentCard title={"Name Service"} description={serviceData!.name} />
            </div>
            <div className="row-start-3">
              <MiniComponentCard title={"Code Service"} description={serviceData!.code} />
            </div>
            <div className="row-span-2 gap-y-10 items-stretch row-start-1 h-full w-full">
              <MiniComponentCard title={"Description"} description={serviceData!.description!} className="h-full flex flex-col" />
            </div>
          </div>
        </ComponentCard>
        <ComponentCard title={"Detail Service - Payment & Subscription"}>
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <div className="row-start-1">
              <MiniComponentCard title={"Pricing Methods"} description={serviceData!.pricingMethods} />
            </div>
            <div className="row-start-1">
              <MiniComponentCard title={"Price"} description={serviceData!.price.toString()} />
            </div>
            <div className="row-start-2">
              <MiniComponentCard title={"Validity Period"} description={serviceData!.validityPeriod.toString()} />
            </div>
            <div className="row-span-2">
              <MiniComponentCard title={"Unit"} description={serviceData!.unit} />
            </div>
          </div>
        </ComponentCard>
        <ComponentCard title={"Detail Service - Service Attribute"}>
          <div className="grid grid-cols-2 grid-rows-1 gap-4">
            <div className="row-start-1">
              <MiniComponentCard title={"Service URL"} description={serviceData!.serviceUrl!} />
            </div>
            <div className="row-start-1">
              <MiniComponentCard title={"Service Logo"} description={serviceData!.serviceLogo!} />
            </div>
          </div>
        </ComponentCard>
        <ComponentCard title={"Others"}>
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <div className="row-start-1">
              <MiniComponentCard title={"Created"} description={serviceData!.createdDate} />
            </div>
            <div className="row-start-1">
              <MiniComponentCard title={"Created By"} description={serviceData!.createdBy} />
            </div>
            <div className="row-start-2">
              <MiniComponentCard title={"Updated"} description={serviceData!.updatedDate ? serviceData?.updatedDate! : "null"} />
            </div>
            <div className="row-start-2">
              <MiniComponentCard title={"Updated By"} description={serviceData!.updatedBy ? serviceData?.updatedBy! : "null"} />
            </div>
          </div>
        </ComponentCard>
        <ComponentCard title="List of tenants">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
            <div className="max-w-full overflow-x-auto">
              {
                (fetchStatus) ? (
                  (isDataFound) ? (
                  <DynamicTableRowAction<tenantServices>
                    data={dataTenant}
                    columns={[
                      { header: 'Tenant Id', key: 'tenantId' },
                      { header: 'Expired Date', key: 'expiredDate' },
                      { header: 'isActive', key: 'isActive' }
                    ]}
                    ActionComponent={ButtonCustom}
                    actionComponentClassName={""}
                    onActionClick={(data) => {
                      alert("This featur is not available in current version!")
                    }}
                  />
                  ) : (
                    <div className="grid grid-cols-1 grid-rows-1 gap-4">
                      <div className="row-start-1">
                        <MiniComponentCard title={"List Tenants"} description={"No Data found!"} />
                      </div>
                    </div>
                  )
                ) : (
                  <TableLoadingSkeleton
                  />
                )

              }
            </div>
          </div>
          {
            isDataFound && <Pagination currentPage={pageInfo.currPage} totalPages={pageInfo.totalPage} onPageChange={onPageChange} />
          }
          
        </ComponentCard>
      </div>
      :
      <div>
        <ComponentCard title={"Detail Service"}>
          <MiniComponentCard title={"Detail service"} description={"No Data found!"} />
        </ComponentCard>
      </div>
      }
      
    </div>

  )
}

export default ServcicesDetailsContent;