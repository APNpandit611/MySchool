import Announcements from "@/components/Announcements";
import AttendanceChartContainer from "@/components/AttendanceChartContainer";
import CountChartContainer from "@/components/CountChartContainer";
import EventCalander from "@/components/EventCalander";
import FinanceChart from "@/components/FinanceChart";
import UserCard from "@/components/UserCard";
import React from "react";

const Admin = () => {
    return (
        <div className="m-4 flex flex-col gap-4 md:flex-row">
            <div className="w-full lg:w-2/3 flex flex-col gap-8">
                {/* left */}
                <div className="flex flex-wrap gap-4 justify-between">
                    <UserCard type="admin" />
                    <UserCard type="teacher" />
                    <UserCard type="parent" />
                    <UserCard type="student" />
                </div>
                {/* MiddleCharts */}
                <div className="flex gap-4 flex-col lg:flex-row">
                    {/* Count CHart */}
                    <div className="w-full lg:w-1/3 h-[450px]">
                        {" "}
                        <CountChartContainer />{" "}
                    </div>
                    {/* Attendnece chart */}

                    <div className="w-full lg:w-2/3 h-[450px]">
                        <AttendanceChartContainer />
                    </div>
                </div>
                {/* BottomCHarts */}
                <div className="w-full h-[500px]">
                    <FinanceChart />
                </div>
            </div>

            {/* Right */}
            <div className="w-full lg:w-1/3 flex flex-col gap-8">
                <EventCalander />
                <Announcements />
            </div>
        </div>
    );
};

export default Admin;
