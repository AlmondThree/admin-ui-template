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
import { ListIcon, PaperPlaneIcon, TrashBinIcon, PencilIcon } from "@/icons";
import InputField from "../form/input/InputField";
import TextArea from "../form/input/TextArea";
import Select from "../form/Select";
import { PricingMethodsData } from "@/models/PricingMethods";
import { useAuth } from "@/context/AuthContext";

type paginationPropsLogs = {
    currPage: number,
    totalPage: number,
    size: number
}

interface PricingMethodsListProp {
    query: string;
}

const unitOption = [
    { value: "month", label: "Month" },
    { value: "week", label: "Week" },
    { value: "day", label: "Day" },
    { value: "hour", label: "Hour" },
    { value: "minute", label: "Minute" },
    { value: "second", label: "Second" },
]

const ButtonCustom: React.FC<ActionComponentProps<PricingMethodsData>> = ({ onClick }) => (
    <Button size="sm" variant="primary" startIcon={<PencilIcon />} onClick={onClick}>Edit</Button>
);

const PricingMethodsListContent: React.FC<PricingMethodsListProp> = ({ query }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<PricingMethodsData[]>([]);
    const [dataPricing, setDataPricing] = useState<PricingMethodsData>();
    const [fetchStatus, setFetchStatus] = useState<boolean>(false);
    const [pageInfo, setPageInfo] = useState<paginationPropsLogs>({
        currPage: 1,
        totalPage: 10,
        size: 5
    });

    const [description, setDescription] = useState<string | undefined>();

    const [unit, setUnit] = useState<string>();

    const [isEdit, setIsEdit] = useState(false);

    const onPageChange = (pageNumber: number) => {
        setPageInfo({ ...pageInfo, currPage: pageNumber })
    }

    const { currPage, size } = pageInfo;

    const { isOpen, openModal, closeModal } = useModal(false);

    const { Props } = useAuth();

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

    useEffect(() => {
        if (!isOpen) {
            setIsEdit(false);
            setDescription("");
        }
    }, [isOpen, isEdit])

    const pushAddPricingMethods = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
        closeModal();
        setIsLoading(true);

        const formData = new FormData(e.currentTarget);

        const finalFormData: PricingMethodsData = {
            code: formData.get("code") as string,
            name: formData.get("name") as string,
            description: description,
            logic: (formData.get("logic")) ? parseInt(formData.get("logic") as string) : 0,
            counter: (formData.get("counter")) ? parseInt(formData.get("counter") as string) : 0,
            unit: (unit) ? unit : "",
        }

        const attribute = {
            url: (isEdit) ? `/api/pricing-methods/${finalFormData.code}` : `/api/pricing-methods`,
            method: (isEdit) ? 'PUT' : 'POST',
        }

        const apiCall = await fetch(
          attribute.url,
          {
            method: attribute.method,
            headers: 
              {
                'x-user-id': Props.username,
                'Content-Type': 'application/json',
              },
            body: JSON.stringify(finalFormData)
          }
        )

        if(apiCall.ok) {
          setIsLoading(false)
          alert("Success add pricing methods!");
          window.location.href = `/pricing-methods`;
        } else {
          setIsLoading(false)
          alert("Error add pricing methods");
        }

    }

    return (
        <div className="grid grid-cols-1 gap-4">
            {isLoading && <Loading />}
            <ComponentCard title="Pricing Methods List">
                <div className="grid grid-cols-2">
                    <div className="flex items-center">
                        <p className="text-m text-gray-600">Pricing Methods:</p>
                    </div>
                    <div className="flex justify-end pr-[3%]">
                        <Button size="sm" variant="primary" startIcon={<ListIcon />} onClick={() => openModal()}>
                            Add Pricing Methods
                        </Button>
                    </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                    <div className="max-w-full overflow-x-auto">
                        {
                            (fetchStatus) ? (
                                <DynamicTableRowAction<PricingMethodsData>
                                    data={data}
                                    columns={[
                                        { header: 'Code', key: 'code' },
                                        { header: 'Service Name', key: 'name' },
                                        { header: 'Description', key: 'description' },
                                        { header: 'Logic', key: 'logic' },
                                        { header: 'Counter', key: 'counter' },
                                        { header: 'Unit', key: 'unit' },
                                        { header: 'Created Date', key: 'createdDate' },
                                        { header: 'Created By', key: 'createdBy' },
                                        { header: 'Updated Date', key: 'updatedDate' },
                                        { header: 'Updated By', key: 'updatedBy' }
                                    ]}
                                    ActionComponent={ButtonCustom}
                                    actionComponentClassName={""}
                                    onActionClick={(data) => {
                                        setIsEdit(true);
                                        setDescription(data.description)
                                        setDataPricing(data);
                                        openModal();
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
                        {"Add Pricing Methods"}
                    </h4>
                   <div>
                        <form className="grid grid-cols-2 grid-rows-5 gap-3" onSubmit={pushAddPricingMethods}>
                            <div className="col-span-2">
                                <label>Pricing Methods Name</label>
                                <InputField
                                    name="name"
                                    type="text"
                                    placeholder="Input pricing methods name"
                                    defaultValue={isEdit ? dataPricing?.name : ""}
                                 />
                            </div>
                            <div className="row-start-2">
                                <label>Pricing Methods Code</label>
                                <InputField
                                    name="code"
                                    type="text"
                                    placeholder="Input pricing methods code"
                                    defaultValue={isEdit ? dataPricing?.code : ""}
                                 />
                            </div>
                            <div className="row-span-2 gap-y-10 items-stretch row-start-2">
                                <label className="gap-y-10">Pricing Methods Description</label>
                                <TextArea 
                                    className="text-black"
                                    rows={5}
                                    placeholder="Input description"
                                    value={description}
                                    disabled={false}
                                    onChange={(value) => setDescription(value)}
                                />
                            </div>
                            <div className="row-start-3">
                                <label>Logic</label>
                                <InputField
                                    name="logic"
                                    type="number"
                                    placeholder="Input Logic"
                                    defaultValue={isEdit ? dataPricing?.logic : ""}
                                />
                            </div>
                            <div className="row-start-4">
                                <label>Counter</label>
                                <InputField
                                    name="counter"
                                    type="number"
                                    placeholder="Input Counter"
                                    defaultValue={isEdit ? dataPricing?.counter : ""}
                                />
                            </div>
                            <div className="row-start-4">
                                <label>Unit</label>
                                <Select
                                    options={unitOption}
                                    placeholder="Select unit"
                                    defaultValue={isEdit ? dataPricing?.unit : ""}
                                    onChange={(value) => setUnit(value)}
                                />
                            </div>
                            
                            <div className="row-start-5"/> 

                            <div className="flex items-center justify-end w-full gap-3 mt-6 row-start-5">
                                <Button size="sm" variant="outline" onClick={closeModal}>
                                    Close
                                </Button>
                                {isEdit && 
                                    <Button size="sm">
                                        <TrashBinIcon />
                                        Delete Pricing Methods
                                    </Button>
                                }
                                <Button size="sm">
                                    <PaperPlaneIcon />
                                    Add Pricing Methods
                                </Button>
                            </div>       
                        </form>
                   </div>
                </DynamicModal>
            </ComponentCard>
        </div>

    )
}

export default PricingMethodsListContent;