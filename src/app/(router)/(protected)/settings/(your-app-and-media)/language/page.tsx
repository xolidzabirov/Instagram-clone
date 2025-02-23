'use client'

import { useState } from "react"

export default function PageLanguage() {
  const [search,setSearch] = useState('')

  let arr = [
    {id: 1, lang: 'Russian'},
    {id: 2, lang: 'English'},
    {id: 3, lang: 'French'},
    {id: 4, lang: 'Chinese'},
    {id: 5, lang: 'Japanese'},
    {id: 6, lang: 'Italian'},
    {id: 7, lang: 'Portugal'},
    {id: 8, lang: 'Argentinian'},
    {id: 9, lang: 'Brazilian'},
  ]

  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[20px]">
        <h1 className="text-[20px] font-bold">Языковые предпочтения</h1>
        <h3 className="font-bold">Язык приложения</h3>
        <p className="font-light text-[14px]">Текст на кнопках, заголовки и другой текст в Instagram — на языке, который вы <br /> предпочитаете.</p>
        <input value={search} onChange={ev=>setSearch(ev.target.value)}
        type="text" placeholder="Search" className="w-[610px] h-[50px] rounded-xl pl-[20px] bg-gray-800"/>
        <div className="w-[610px] max-h-[215px] overflow-y-auto">
          {
            arr.filter(el=>el.lang.toLocaleLowerCase().includes(search.toLocaleLowerCase())).map((el:any)=>{
              return (
                <div className="h-[40px] flex justify-between items-center p-[0px_20px]">
                  <p>{el.lang}</p>
                  <input type="radio" className="w-[20px] h-[20px]"/>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}