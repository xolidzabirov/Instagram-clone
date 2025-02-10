'use client'

import { useState } from "react"

export default function Create() {
  
  const [backModal, setBackModal] = useState(false)

  return <>
    {backModal && <div style={{ backgroundColor: "rgba(0, 0, 0, 0.575)" }} className="fixed h-[100vh] z-50 items-center w-[100%]">
      <div className="bg-white m-auto text-center mt-[350px] h-[190px] w-[450px] rounded-xl">
        <h2 className="pt-[20px] font-bold">Отменить публикацию?</h2>
        <p className="mt-[10px] text-gray-500">Если вы выйдете, изменения не будут сохранены.</p>
        <button onClick={() => { setBackModal(false), setCntModal(1) }} className="w-[100%] mt-[20px] border-t-[1px] h-[45px] text-[red]">Удалить</button>
        <button onClick={() => setBackModal(false)} className="w-[100%] border-t-[1px] h-[40px]">Отмена</button>
      </div>
    </div>}
  </>
}