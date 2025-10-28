"use client"
import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation';

const TableSearch = () => {

  const router =  useRouter();

  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = (e.currentTarget[0] as HTMLInputElement).value;
    const params = new URLSearchParams(window.location.search)
    params.set("search", value)
    router.push(`${window.location.pathname}?${params}`);
  }

  return (
    <form onSubmit={handleSubmit} className='w-full md:w-auto flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-300 px-2'>
        {/* SEARCH BAR */}
        <Image src="/search.png" alt='' height={14} width={14}/>
        <input placeholder='Search...' type='text' className='w-[200px] p-2 bg-transparent rounded-md text-small outline-none'/>
      </form>
  )
}

export default TableSearch
