import Image from 'next/image';

import { FaCircleChevronLeft } from "react-icons/fa6";
import { FaCircleChevronRight } from "react-icons/fa6";

export default function About() {
    return(
        <div className="flex items-center justify-center bg-[#F2EFE0] text-black px-16 py-[20vh]">
            <div className='flex flex-col gap-[8vh] items-center text-center'>
                <p className="text-6xl w-[75vw]">Discover, customize, and download templates that fit your every need</p>
                <p className='text-lg'>Browse a curated library and find the perfect design in minutes</p>
            </div>
        </div>
    );
}