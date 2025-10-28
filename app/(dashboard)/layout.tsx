import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";
import { School2 } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="h-screen flex">
            {/* LEFT */}
            <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%]">
                <Link
                    href="/"
                    className="flex items-center justify-center gap-2 pt-3"
                >
                    <School2 height={30} width={30} />
                    <span className="hidden lg:block font-extrabold">GPS</span>
                </Link>

                <Menu/>
            </div>

            {/* RIGHT */}
            <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-[#F7F8FA] overflow-y-auto flex flex-col ">
                <Navbar/>
                

                {children}
                
            </div>
        </div>
    );
}
