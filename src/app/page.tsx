"use client"

import Header from "@/components/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SearchIcon } from "lucide-react"
import Image from "next/image"

const Home = () => {
  return (
    <div>
      <Header />
      <div className="p-5">
        <h2 className="text-xl font-bold">Olá, Caio!</h2>
        <p className="text-sm text-gray-400">Segunda-feira, 05 de agosto.</p>

        <div className="mt-6 flex items-center gap-2">
          <Input placeholder="Faça sua busca..." />

          <Button size="icon" className="bg-[#8162FF] hover:bg-[#8162FF]/90">
            <SearchIcon className="text-white" />
          </Button>
        </div>

        <div className="relative mt-6 h-[150px] w-full rounded-xl">
          <Image
            src="/banner-01.png"
            alt="Agende com os melhores profissionais"
            fill
            className="rounded-xl object-cover"
          />
        </div>
      </div>
    </div>
  )
}

export default Home
