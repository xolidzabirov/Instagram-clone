'use client'

import { useState } from "react"

export default function PageCloseFriends() {
  const [search,setSearch] = useState('')

  let x =[
    {
      id:1,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZfCKBi-3GZULvA9eCg89H4zmP4QT-ENoKNCeWyEigWhPqj80xuYKvys1W7d6CRbZjKgG4L25wl1iuLEyZZjoEDQ',
      email: 'cr7@gmail.com',
      name: 'CR7'
    },
    {
      id:2,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC87Q93ipZOKP0SPS8StwVBPdeKunKGSpbcrhn28Vj3mF5H9dJwCAPUSTvopAQR-_tLfell0DCTtVUXEDjBZmR7g',
      email: 'JC@gmail.com',
      name: 'JC'
    },
    {
      id:3,
      img: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRUdu5e2skXOgIctcG-_obTve8mu1Y3pgotQ7ybMvKEa4p4amc0L6HI7UYvywkvMUQk--MnGLb6HfEZvoG9bMiaXAxmNpKJshRCb0pJ4NDjyJc65dv08t1Ap5jg0gCtNt9eIzxhRvAYTg',
      email: 'ArnoldSh@gmail.com',
      name: 'Arnold Schwarzenegger'
    },
    {
      id:4,
      img: 'https://cdn.britannica.com/26/157026-050-08ED6418/Sylvester-Stallone-1998.jpg',
      email: 'SS@gmail.com',
      name: 'Sylvester Stallone'
    },
    {
      id:5,
      img: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSTpns9X_fCRtgbX4S9N5Sr5XzdIKnyNNtLh1fh2skbfg83Bmwx4qD2zVluRP_QVFl03XEebGby2yA4PuJ21YfC_w',
      email: 'MD@gmail.com',
      name: 'Matt Damon'
    },
    {
      id:6,
      img: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTnM3XfB_0-Cm0Jn74ZfkG8OXcVnk8x6ms0IzkwZz_2juTFYPb6COtzQl84UK8qCXJhg7xySqQ7bIG-RavSeXYbgynZTITSj3LJQapyPPA',
      email: 'KR@gmail.com',
      name: 'Keanue Reeves'
    },
    {
      id:7,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIdBBh6M3CVpPQwn6IUO5muq3lbDw4wFNRxkxhcrEsOAc2UaYUBXH8R37eEDbNwawqTx5AwKrfg7_HKlmPgYo7Vbp09_8htl7xHGDb3Q',
      email: 'JD@gmail.com',
      name: 'Johnny Depp'
    },
    {
      id:8,
      img: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRQbqwKcYsEB3553TYXsKom7HjkXovjWTZYy2q7HBBcb2ch01f_mEk9ahj6qxIVLHr-8Lc5Y3tLeEncmRLBuzwwxA',
      email: 'BP@gmail.com',
      name: 'Brad Pitt'
    }
  ]

  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Близкие друзья</h1>
        <p className="text-[14px] font-light">Никому не будет отправлено уведомление, что вы изменили свой список близких друзей. <br />
        <button><p className="font-medium text-blue-500">Как это работает.</p></button>
        </p>
        <input value={search} onChange={(ev)=>setSearch(ev.target.value)} type="text" placeholder="Search" className="w-[600px] h-[40px] rounded-xl bg-gray-800 pl-[20px]"/>
        <div className="flex flex-col">
          {
            x.filter(el=>el.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())).map((el:any)=>{
              return (
                <div className="h-[60px] flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <img src={el.img} className="w-[45px] h-[45px] rounded-full" />
                    <div>
                      <h4 className="font-medium text-[13px]">{el.name}</h4>
                      <h5 className="font-light text-[13px]">{el.email}</h5>
                    </div>
                  </div>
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