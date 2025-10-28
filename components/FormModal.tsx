"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import dynamic from "next/dynamic";
import Spinner from "./Spinner";
// import TeacherForm from "./forms/TeacherForm";
// import StudentForm from "./forms/StudentForm";

const TeacherForm = dynamic(() => import("./forms/TeacherForm"), {
    loading: () => <Spinner/>
})

const StudentForm = dynamic(() => import("./forms/StudentForm"), {
    loading: () => <Spinner/>
})

const ParentForm = dynamic(() => import("./forms/ParentForm"), {
    loading: () => <Spinner/>
})

const forms: {
    [key: string]: (type: "create" | "update", data?: any) => JSX.Element;
} = {
    teacher: (type, data) => <TeacherForm type={type} data={data} />,
    student: (type, data) => <StudentForm type={type} data={data} />,
    parent: (type, data) => <ParentForm type={type} data={data} />,
}

const FormModal = ({
    table,
    type,
    data,
    id,
}: {
    table:
        | "teacher"
        | "student"
        | "parent"
        | "class"
        | "subject"
        | "exam"
        | "attendance"
        | "assignment"
        | "event"
        | "announcement"
        | "result"
        | "teacher"
        | "lesson";
    type: "create" | "update" | "delete";
    data?: any;
    id?: number | string;
}) => {
    const size = type === "create" ? "w-8 h-8" : "w-7 h-7";
    const bgColor =
        type === "create"
            ? "bg-yellow"
            : type === "update"
            ? "bg-sky"
            : "bg-purple";

    const [open, setOpen] = useState(false);

    const Form = () => {
        return type === "delete" && id ? (
            <form action="" className="p-4 flex flex-col gap-4 items-center justify-center">
                <span className="text-center font-medium">All the data will be lost. Are you sure you want to delete this {table}?</span>
                <Button variant="destructive" className="bg-red-500 text-white hover:bg-red-600 w-fit cursor-pointer">Delete</Button>
            </form>
        ) : type === "create" || type === "update" ? (
            forms[table](type, data)
        ) : "form not found";
    }
    return (
        <>
            <Button
                onClick={() => setOpen(true)}
                className={`${size} cursor-pointer flex items-center justify-center rounded-full ${bgColor}`}
                size="icon"
            >
                <Image src={`/${type}.png`} alt="" width={14} height={14} />
            </Button>
            {open && (
                <div className="w-screen h-screen fixed left-0 top-0 bg-black/60 backdrop-blur-xs z-[9999] flex items-center justify-center">
                    <div className="bg-white p-4 rounded-md relative w-[90%] nd:w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[40%]">
                        <Form/>
                        <div
                            className="absolute top-3 right-3 cursor-pointer"
                            onClick={() => setOpen(false)}
                        >
                            <Image
                                src="/close.png"
                                alt=""
                                width={14}
                                height={14}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default FormModal;
