import Announcements from "@/components/Announcements";
import BigCalender from "@/components/BigCalender";
import EventCalander from "@/components/EventCalander";
import React from "react";

const StudentPage = () => {
    return (
        <div className="m-4 flex flex-col gap-4 xl:flex-row">
            {/* left */}
            <div className="w-full xl:w-2/3">
                <div className="h-full bg-white p-4 rounded-md">
                  <h1 className="text-xl font-semibold">Schedule 4(A)</h1>
                  <BigCalender/>
                </div>
            </div>
            {/* Right */}
            <div className="w-full xl:w-1/3">
                <EventCalander />
                <Announcements />
            </div>
        </div>
    );
};

export default StudentPage;
