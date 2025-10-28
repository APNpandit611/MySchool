import Image from "next/image";
import CountChart from "./CountChart";
import prisma from "@/lib/prisma";

const CountChartContainer = async () => {
    const data = await prisma.student.groupBy({
        by: ["sex"],
        _count: true,
    });

    const boys = data.find((d) => d.sex === "MALE")?._count || 0;
    const girls = data.find((d) => d.sex === "FEMALE")?._count || 0;

    return (
        <div className="p-4 bg-white rounded-xl w-full h-full relative">
            {/* TITLE */}
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Students</h2>
                <Image src="/moreDark.png" alt="" width={20} height={20} />
            </div>
            {/* CHarts */}

            <CountChart boys={boys} girls={girls} />

            {/* bottom */}
            <div className="flex justify-center gap-16">
                <div className="flex flex-col gap-1 items-center">
                    <div className="flex gap-2 items-center">
                        <div className="w-5 h-5 bg-sky rounded-full" />
                        <h1 className="font-bold">{boys}</h1>
                    </div>

                    <h2 className="text-xs text-gray-300">
                        Boys ({Math.round((boys / (boys + girls)) * 100)} %)
                    </h2>
                </div>

                <div className="flex flex-col gap-1 items-center">
                    <div className="flex gap-2 items-center">
                        <div className="w-5 h-5 bg-yellow rounded-full" />
                        <h1 className="font-bold">{girls}</h1>
                    </div>
                    <h2 className="text-xs text-gray-300">
                        Girls ({Math.round((girls / (boys + girls)) * 100)} %)
                    </h2>
                </div>
            </div>
        </div>
    );
};

export default CountChartContainer;
