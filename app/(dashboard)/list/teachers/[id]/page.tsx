import Announcements from "@/components/Announcements";
import BigCalender from "@/components/BigCalender";
import FormModal from "@/components/FormModal";
import Performance from "@/components/Performance";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SingleTeacherPage = () => {
    return (
        <div className="flex-1 p-4 flex flex-col gap-4 xl:flex-row">
            {/* LEFT */}
            <div className="w-full xl:w-2/3">
                {/* TOP */}
                <div className="flex flex-col gap-4 lg:flex-row ">
                    {/* USER INFO CARD */}
                    <div className="bg-sky py-6 px-4 rounded-md flex-1 flex gap-4">
                        <div className="w-1/3">
                            <Image
                                src="https://images.pexels.com/photos/2888150/pexels-photo-2888150.jpeg?auto=compress&cs=tinysrgb&w=1200"
                                alt=""
                                width={144}
                                height={144}
                                className="w-36 h-36 rounded-full object-cover"
                            />
                        </div>
                        <div className="w-2/3 flex flex-col justify-between gap-4">
                        <div className="flex gap-2 items-center">
                            <h1 className="text-xl font-semibold">
                                {" "}
                                Leonard Snyder
                            </h1>
                            <FormModal
                                table="teacher"
                                type="update"
                                data={{
                                    id: 1,
                                    username: "leonardsnyder",
                                    password: "password123",
                                    firstName: "Leonard",
                                    lastName: "Snyder",
                                    email: "leonard@snyder.com",
                                    photo: "https://images.pexels.com/photos/2888150/pexels-photo-2888150.jpeg?auto=compress&cs=tinysrgb&w=1200",
                                    phone: "1234567890",
                                    sex: "male",
                                    birthdate: "1990-01-01",
                                    bloodType: "A+",
                                    address: "123 Main St, Anytown, USA",
                                }}
                            />
                            </div>
                            <p className="text-sm text-gray-500">
                                &Lorem ipsum dolor sit amet consectetur,
                                adipisicing elit. Modi autem et repellendus
                                maiores ratione quis molestiae.
                            </p>
                            <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-medium">
                                <div className="w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2">
                                    <Image
                                        src="/blood.png"
                                        alt=""
                                        width={14}
                                        height={14}
                                    />
                                    <span>A+</span>
                                </div>
                                <div className="w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2">
                                    <Image
                                        src="/date.png"
                                        alt=""
                                        width={14}
                                        height={14}
                                    />
                                    <span>January 2022</span>
                                </div>
                                <div className="w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2">
                                    <Image
                                        src="/mail.png"
                                        alt=""
                                        width={14}
                                        height={14}
                                    />
                                    <span>user@email.com</span>
                                </div>
                                <div className="w-full md:w-1/3 lg:w-full 2xl:w-1/3 flex items-center gap-2">
                                    <Image
                                        src="/phone.png"
                                        alt=""
                                        width={14}
                                        height={14}
                                    />
                                    <span>+358 44 9829209</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* SMALL CARDS */}
                    <div className="flex-1 flex gap-4 justify-between flex-wrap">
                        {/* CARDS */}
                        <div className="bg-white p-4 rounded-md flex gap-4 w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
                            <Image
                                src="/SingleAttendance.png"
                                alt=""
                                width={24}
                                height={24}
                                className="w-6 h-6"
                            />
                            <div className="">
                                <h1 className="text-xl font-semibold">90%</h1>
                                <span className="text-sm text-gray-400">
                                    Attendance
                                </span>
                            </div>
                        </div>
                        {/* CARDS */}
                        <div className="bg-white p-4 rounded-md flex gap-4 w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
                            <Image
                                src="/SingleBranch.png"
                                alt=""
                                width={24}
                                height={24}
                                className="w-6 h-6"
                            />
                            <div className="">
                                <h1 className="text-xl font-semibold">2</h1>
                                <span className="text-sm text-gray-400">
                                    Branches
                                </span>
                            </div>
                        </div>
                        {/* CARDS */}
                        <div className="bg-white p-4 rounded-md flex gap-4 w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
                            <Image
                                src="/SingleLesson.png"
                                alt=""
                                width={24}
                                height={24}
                                className="w-6 h-6"
                            />
                            <div className="">
                                <h1 className="text-xl font-semibold">6</h1>
                                <span className="text-sm text-gray-400">
                                    Lessons
                                </span>
                            </div>
                        </div>
                        {/* CARDS */}
                        <div className="bg-white p-4 rounded-md flex gap-4 w-full md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
                            <Image
                                src="/SingleClass.png"
                                alt=""
                                width={24}
                                height={24}
                                className="w-6 h-6"
                            />
                            <div className="">
                                <h1 className="text-xl font-semibold">6</h1>
                                <span className="text-sm text-gray-400">
                                    Classes
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* BOTTOM */}
                <div className="mt-4 bg-white rounded-md p-4 h-[800px]">
                    <h1>Teacher&apos;s Schedule</h1>
                    <BigCalender />
                </div>
            </div>
            {/* RIGHT */}
            <div className="w-full xl:w-1/3 flex flex-col gap-4">
                {/* SHORTCUTS */}
                <div className="bg-white p-4 rounded-md">
                    <h1 className="text-xl font-semibold">Shortcuts</h1>
                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                        <Link href={`/list/classes?supervisorId=${"teacher2"}`} className="p-3 rounded-md bg-skyLight">
                            Teacher&apos;s Classes
                        </Link>
                        <Link
                            href={`/list/students?teacherId=${"teacher2"}`}
                            className="p-3 rounded-md bg-purpleLight"
                        >
                            Teacher&apos;s Students
                        </Link>
                        <Link
                            href={`/list/lessons?teacherId=${"teacher2"}`}
                            className="p-3 rounded-md bg-yellowLight"
                        >
                            Teacher&apos;s Lessons
                        </Link>
                        <Link href={`/list/exams?teacherId=${"teacher2"}`} className="p-3 rounded-md bg-pink-50">
                            Teacher&apos;s Exams
                        </Link>
                        <Link href={`/list/assignments?teacherId=${"teacher2"}`} className="p-3 rounded-md bg-skyLight">
                            Teacher&apos;s Assignments
                        </Link>
                    </div>
                </div>
                <Performance />
                <Announcements />
            </div>
        </div>
    );
};

export default SingleTeacherPage;
