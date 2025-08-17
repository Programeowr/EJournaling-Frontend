import Link from "next/link";
import { FaUserCircle } from "react-icons/fa";

export default function Header(){
    return(
        <div className="flex justify-between text-black text-xl py-4 px-24 bg-[#F2EFE0]">
            <h3>eJournaling</h3>
            <div className="flex gap-24">
                <Link href="/" className="hover:cursor-pointer">
                    Home
                </Link>
                <Link href="/resources" className="hover:cursor-pointer">
                    Resources
                </Link>
                <Link href="/dashboard" className="hover:cursor-pointer">
                    Dashboard
                </Link>
                <Link href="/contact" className="hover:cursor-pointer">
                    Contact
                </Link>
            </div>
            <Link href="/profile" className="flex gap-4 hover:cursor-pointer items-center">
                <FaUserCircle size={30} />
                <p>User</p>
            </Link>
        </div>
    );
}