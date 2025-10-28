import prisma from "@/lib/prisma";
import Image from "next/image";

const UserCard = async ({ type }: { type: "admin" | "teacher" | "parent" | "student" }) => {
    
  const roleMap: Record<typeof type, any> = {
        admin: prisma.admin,
        teacher: prisma.teacher,
        parent: prisma.parent,
        student: prisma.student,
    };

    const data = await roleMap[type].count();


    return (
        <div className="rounded-2xl odd:bg-purple even:bg-yellow  p-4 flex-1 min-w-[130px]">
            <div className="rounded-2xl flex items-center justify-between">
                <span className="text-[10px] text-green-600 bg-white  px-2 py-1 rounded-full">
                    2024/25
                </span>
                <Image src="/more.png" alt="" width={20} height={20} />
            </div>
            <h1 className="text-2xl font-semibold my-4 text-black">{data}</h1>
            <h2 className="capitalize text-sm font-medium text-gray-500 dark:text-gray-400">
                {type}s
            </h2>
        </div>
    );
};

export default UserCard;
