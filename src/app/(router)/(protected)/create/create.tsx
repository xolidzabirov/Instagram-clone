'use client'

import { setCreateModal, setDropModal } from "@/entities/create/reducers/creatSlice"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/shared/ui/sidebar"
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover"
import { SquarePlus } from "lucide-react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"

export default function Create() {

  const { modalDrop, createModal } = useSelector((store) => store.create)

  const dispatch = useDispatch()

  const [backModal, setBackModal] = useState(false)

  return <>
    {/* {backModal && <div style={{ backgroundColor: "rgba(0, 0, 0, 0.575)" }} className="fixed h-[100vh] z-50 items-center w-[100%]">
      <div className="bg-white m-auto text-center mt-[350px] h-[190px] w-[450px] rounded-xl">
        <h2 className="pt-[20px] font-bold">Отменить публикацию?</h2>
        <p className="mt-[10px] text-gray-500">Если вы выйдете, изменения не будут сохранены.</p>
        <button onClick={() => { setBackModal(false), setCntModal(1) }} className="w-[100%] mt-[20px] border-t-[1px] h-[45px] text-[red]">Удалить</button>
        <button onClick={() => setBackModal(false)} className="w-[100%] border-t-[1px] h-[40px]">Отмена</button>
      </div>
    </div>} */}

    <Popover open={modalDrop}>
      <PopoverTrigger className="flex items-center h-[40px]" asChild>
        <a href='/'>
          <div className="flex items-center w-[95%] ml-[8%] gap-[25px]" >
            <SquarePlus />
            <span className="text-lg">Create</span>
          </div>
        </a>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] ml-[50px] h-[110px]">
        <div onClick={() => { dispatch(setCreateModal(true)), dispatch(setDropModal(false)) }} className="flex justify-evenly pb-[10px] items-center">
          <p style={{ fontSize: "17px" }}>Публикация</p>
          <svg aria-label="Публикация" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
            <path d="m18.509 14.757-4.285-2.474a.857.857 0 0 0-1.286.743v4.948a.857.857 0 0 0 1.286.742l4.285-2.474a.857.857 0 0 0 0-1.485ZM5.225 3.977a1.25 1.25 0 1 0 1.25 1.25 1.25 1.25 0 0 0-1.25-1.25ZM19.5 7.5h-3v-3a4.004 4.004 0 0 0-4-4h-8a4.004 4.004 0 0 0-4 4v8a4.004 4.004 0 0 0 4 4h3v3a4.004 4.004 0 0 0 4 4h8a4.004 4.004 0 0 0 4-4v-8a4.004 4.004 0 0 0-4-4Zm-12 7h-3a1.997 1.997 0 0 1-1.882-1.349l2.607-2.607L7.5 12.819Zm.23-4.28L6.41 8.9a1.679 1.679 0 0 0-2.37 0L2.5 10.44V4.5a2.003 2.003 0 0 1 2-2h8a2.003 2.003 0 0 1 2 2v3h-3a3.992 3.992 0 0 0-3.77 2.72ZM21.5 19.5a2.003 2.003 0 0 1-2 2h-8a2.003 2.003 0 0 1-2-2v-8a2.003 2.003 0 0 1 2-2h8a2.003 2.003 0 0 1 2 2Z"></path>
          </svg>
        </div>

        <div className="flex justify-evenly items-center pt-[10px] border-t-[1px] w-[100%] border-grey">
          <p style={{ fontSize: "17px" }}>Прямой эфир</p>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-radio"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" /><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" /><circle cx="12" cy="12" r="2" /><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" /><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" /></svg>
        </div>
      </PopoverContent>
    </Popover>
  </>
}