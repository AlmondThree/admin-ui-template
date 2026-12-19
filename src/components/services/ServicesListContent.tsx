"use client"

import { useEffect, useState } from "react";
import TableLoadingSkeleton from "../tables/TableLoadingSkeleton";
import ComponentCard from "../common/ComponentCard";
import DynamicTableRowAction, { ActionComponentProps } from "../tables/DynamicTableRowAction";
import Pagination from "../tables/Pagination";
import Button from "../ui/button/Button";
import { useModal } from "@/hooks/useModal";
import DynamicModal from "../modal/DynamicModal";
import Loading from "@/app/loading";
import { ListIcon, EyeIcon } from "@/icons";
import InputField from "../form/input/InputField";
import TextArea from "../form/input/TextArea";
import Select from "../form/Select";
import { servicesData } from "@/manifest/object/servicesProps";

type paginationPropsLogs = {
    currPage: number,
    totalPage: number,
    size: number
}

interface ServicesListProp {
    query: string;
}

interface dataServices {
    Id: string;
    name: string;
    description: string;
    code: string;
    price: number;
    pricingMethods: string;
    validityPeriod: number;
    unit: string;
    serviceUrl: string;
    serviceLogo :string;
    isActive: boolean;
    createdDate: string;
    createdBy: string;
    updatedDate?: string;
    updatedBy?: string
}

const unitOption = [
    { value: "month", label: "Month" },
    { value: "week", label: "Week" },
    { value: "day", label: "Day" },
    { value: "hour", label: "Hour" },
    { value: "minute", label: "Minute" },
    { value: "second", label: "Second" },
]

const ButtonCustom: React.FC<ActionComponentProps<dataServices>> = ({ onClick }) => (
    <Button size="sm" variant="primary" startIcon={<EyeIcon />} onClick={onClick}>Details</Button>
);

const ServicesListContent: React.FC<ServicesListProp> = ({ query }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<dataServices[]>([]);
    const [fetchStatus, setFetchStatus] = useState<boolean>(false);
    const [pageInfo, setPageInfo] = useState<paginationPropsLogs>({
        currPage: 1,
        totalPage: 10,
        size: 5
    });

    const [description, setDescription] = useState<string | undefined>();

    const [pmOption, setPmOption] = useState<{ value: string; label: string }[]>([]);
    const [pricingMethods, setPricingMethods] = useState<string>();

    const [unit, setUnit] = useState<string>();

    const onPageChange = (pageNumber: number) => {
        setPageInfo({ ...pageInfo, currPage: pageNumber })
    }

    const { currPage, size } = pageInfo;

    const { isOpen, openModal, closeModal } = useModal(false);

    useEffect(() => {
        async function fetchData() {
            const apiCall = await fetch(
                `/api/pricing-methods/list`,
                {
                    method: "GET",
                    headers: { 'Content-Type': 'application/json' }
                }
            );

            if (apiCall.ok) {
                const res = await apiCall.json();

                const pmOptionData = res.data.map((item: { code: string }) => ({
                    value: item.code,
                    label: item.code
                }));

                setPmOption(pmOptionData);
                
            }
        }

        fetchData();
    }, [])

    useEffect(() => {
        async function fetchData() {
            const apiCall = await fetch(
                `/api/services/list?ordered=DESC&page=${currPage}&size=${size}`,
                {
                    method: "GET",
                    headers: { 'Content-Type': 'application/json' }
                }
            );

            if (apiCall.ok) {
                const res = await apiCall.json();

                setData(res.data);

                setPageInfo(prev => ({
                    ...prev,
                    totalPage: res.pages.totalPage
                }));

                setFetchStatus(true);
            }
        }

        fetchData();

    }, [currPage, size, setData]);

    const pushAddServices = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
        closeModal();
        setIsLoading(true);

        const formData = new FormData(e.currentTarget);

        const finalFormData: servicesData = {
            name: formData.get("serviceName") as string,
            description: description,
            code: formData.get("serviceCode") as string,
            price: (formData.get("servicePrice")) ? parseInt(formData.get("servicePrice") as string) : 0,
            pricingMethods: (pricingMethods) ? pricingMethods : "",
            validityPeriod: (formData.get("validityPeriod")) ? parseInt(formData.get("validityPeriod") as string) : 0,
            unit: (unit) ? unit : "",
            serviceUrl: formData.get("serviceURL") as string,
            serviceLogo: formData.get("serviceLogo") as string,
            isActive: true
        }

        const apiCall = await fetch(
          `/api/services`,
          {
            method: "POST",
            headers: 
              {
                'Content-Type': 'application/json',
              },
            body: JSON.stringify(finalFormData)
          }
        )

        if(apiCall.ok) {
          setIsLoading(false)
          alert("Success add services!");
          window.location.href = `/services`;
        } else {
          setIsLoading(false)
          alert("Error add services");
        }

    }

    const redirectToDetailServices = async (id: string) => {
        window.location.href = `/services/${id}`;
    }

    return (
        <div className="grid grid-cols-1 gap-4">
            {isLoading && <Loading />}
            <ComponentCard title="Services">
                <div className="grid grid-cols-2">
                    <div className="flex items-center">
                        <p className="text-m text-gray-600">Traxify Services:</p>
                    </div>
                    <div className="flex justify-end pr-[3%]">
                        <Button size="sm" variant="primary" startIcon={<ListIcon />} onClick={() => openModal()}>
                            Add Services
                        </Button>
                    </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                    <div className="max-w-full overflow-x-auto">
                        {
                            (fetchStatus) ? (
                                <DynamicTableRowAction<dataServices>
                                    data={data}
                                    columns={[
                                        { header: 'Id Services', key: 'Id' },
                                        { header: 'Service Name', key: 'name' },
                                        { header: 'Description', key: 'description' },
                                        { header: 'Code', key: 'code' },
                                        { header: 'Price', key: 'price' },
                                        { header: 'Pricing Methods', key: 'pricingMethods' },
                                        { header: 'Validity Period', key: 'validityPeriod' },
                                        { header: 'Unit', key: 'unit' },
                                        { header: 'Service Url', key: 'serviceUrl' },
                                        { header: 'Service Logo', key: 'serviceLogo' },
                                        { header: 'Is Active', key: 'isActive' },
                                        { header: 'Created Date', key: 'createdDate' },
                                        { header: 'Created By', key: 'createdBy' },
                                        { header: 'Updated Date', key: 'updatedDate' },
                                        { header: 'Updated By', key: 'updatedBy' }
                                    ]}
                                    ActionComponent={ButtonCustom}
                                    actionComponentClassName={""}
                                    onActionClick={(data) => {
                                        redirectToDetailServices(data.Id);
                                    }}
                                />
                            ) : (
                                <TableLoadingSkeleton
                                />
                            )

                        }
                    </div>
                </div>
                <Pagination currentPage={pageInfo.currPage} totalPages={pageInfo.totalPage} onPageChange={onPageChange} />
                <DynamicModal modalProps={{
                    isOpen,
                    openModal,
                    closeModal
                }}>

                    <h4 className="mb-6 text-lg font-medium text-gray-800 dark:text-white/90">
                        {"Add Services"}
                    </h4>
                   <div>
                        <form className="grid grid-cols-2 grid-rows-5 gap-3" onSubmit={pushAddServices}>
                            <div className="col-span-2">
                                <label>Service Name</label>
                                <InputField
                                    name="serviceName"
                                    type="text"
                                    placeholder="Input service name"
                                 />
                            </div>
                            <div className="row-start-2">
                                <label>Service Code</label>
                                <InputField
                                    name="serviceCode"
                                    type="text"
                                    placeholder="Input service code"
                                 />
                            </div>
                            <div className="row-span-2 gap-y-10 items-stretch row-start-2">
                                <label className="gap-y-10">Service Description</label>
                                {/* <InputField className="py-16 items-start"></InputField> */}
                                <TextArea 
                                    className="text-black"
                                    rows={5}
                                    placeholder="Input description"
                                    value={description} 
                                    onChange={(value) => setDescription(value)}
                                />
                            </div>
                            <div className="row-start-3">
                                <label>Service Price</label>
                                <InputField
                                    name="servicePrice"
                                    type="number"
                                    placeholder="Input price"
                                />
                            </div>
                            <div className="row-start-4">
                                <label>Service Url</label>
                                <InputField
                                    name="serviceURL"
                                    type="text"
                                    placeholder="Input Service URL"
                                />
                            </div>
                            <div className="row-start-4">
                                <label>Pricing Methods</label>
                                <Select
                                    options={pmOption}
                                    placeholder="Select pricing methods"
                                    onChange={(value) => setPricingMethods(value)}
                                />
                            </div>
                            <div className="row-start-5">
                                <label>Validity Period</label>
                                <InputField
                                    name="validityPeriod"
                                    type="number"
                                    placeholder="Input validity period"
                                />
                            </div>
                            <div className="row-start-5">
                                <label>Unit</label>
                                <Select
                                    options={unitOption}
                                    placeholder="Select unit"
                                    onChange={(value) => setUnit(value)}
                                />
                            </div>
                            <div className="row-start-6">
                                <label>Service Logo</label>
                                <InputField
                                    name="serviceLogo"
                                    defaultValue={""}

                                />
                            </div>
                            
                            <div className="row-start-7"/> 

                            <div className="flex items-center justify-end w-full gap-3 mt-6 row-start-7">
                                <Button size="sm" variant="outline" onClick={closeModal}>
                                    Close
                                </Button>
                                <Button size="sm">
                                    Add Services
                                </Button>
                            </div>       
                        </form>
                   </div>
                </DynamicModal>
            </ComponentCard>
        </div>

    )
}

export default ServicesListContent;