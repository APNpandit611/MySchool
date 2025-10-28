import Image from "next/image";
import prisma from "@/lib/prisma";
import AttendenceChart from "./AttendenceChart";

const AttendanceChartContainer = async () => {
    // const today = new Date(); //today's date
    // const dayOfTheWeek = today.getDay(); //days of the week in number eg: monday: 1 sunday: 0 friday: 5
    // const daySinceMonday = dayOfTheWeek === 0 ? 6 : dayOfTheWeek - 1; // get number of days since last monday

    // const lastMonday = new Date(today); // create date

    // lastMonday.setDate(today.getDate() - daySinceMonday); // set last monday's date

    // const resData = await prisma.attendance.findMany({
    //     where: {
    //         date: {
    //             gte: lastMonday,
    //         },
    //     },
    //     select: {
    //         date: true,
    //         present: true,
    //     },
    // });

    // const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri"];

    // const attendanceMap: {
    //     [key: string]: { present: number; absent: number };
    // } = {
    //     Mon: { present: 0, absent: 0 },
    //     Tue: { present: 0, absent: 0 },
    //     Wed: { present: 0, absent: 0 },
    //     Thu: { present: 0, absent: 0 },
    //     Fri: { present: 0, absent: 0 },
    // };

    // resData.forEach((item) => {
    //     const itemDate = new Date(item.date);
    //     const dayOfWeek = itemDate.getDay() - 2;

    //     if (dayOfWeek >= 1 && dayOfWeek <= 5) {
    //         const dayName = daysOfWeek[dayOfWeek - 1];

    //         if (item.present) {
    //             attendanceMap[dayName].present += 1;
    //         } else {
    //             attendanceMap[dayName].absent += 1;
    //         }
    //     }
    // });

    // const data = daysOfWeek.map((day) => ({
    //     name: day,
    //     present: attendanceMap[day].present,
    //     absent: attendanceMap[day].absent,
    // }));

    const today = new Date();
    const dayOfWeek = today.getDay();
    const lastMondayInDays = dayOfWeek == 0 ? 6 : dayOfWeek - 1;
    const lastMonday = new Date();
    lastMonday.setDate(today.getDay() - lastMondayInDays);

    const data = await prisma.attendance.findMany({
        where: {
            date: {
                gte: lastMonday,
            },
        },
        select: {
            present: true,
            date: true,
        },
    });

    const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri"];

    const attendanceMap: {
        [key: string]: { present: number; absent: number };
    } = {
        Mon: { present: 0, absent: 0 },
        Tue: { present: 0, absent: 0 },
        Wed: { present: 0, absent: 0 },
        Thu: { present: 0, absent: 0 },
        Fri: { present: 0, absent: 0 },
    };

    data.forEach((item) => {
        const itemDate = new Date(item.date);
        const dayOfTheWeek = itemDate.getDay() - 2

        if (dayOfTheWeek >= 1 && dayOfTheWeek <= 5) {
            const dayName = daysOfWeek[dayOfTheWeek - 1]

            if (item.present) {
                attendanceMap[dayName].present += 1
            }else{
                attendanceMap[dayName].absent += 1
            }
        }
    })

    const dataReform = daysOfWeek.map((day) => ({
        name:day,
        present: attendanceMap[day].present,
        absent : attendanceMap[day].absent
    }))
    
    return (
        <div className="bg-white rounded-lg p-4 h-full">
            <div className="flex justify-between items-center">
                <h1 className="text-lg font-semibold">Attendance</h1>
                <Image src="/moreDark.png" alt="" width={20} height={20} />
            </div>
            <AttendenceChart data={dataReform} />
        </div>
    );
};

export default AttendanceChartContainer;
