'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { token, User } from "../../page";

export default function PageAccountStatus(){
    const [user,setUser] = useState<User>({})

    async function getProfile() {
        try {
            let {data} = await axios.get(`https://instagram-api.softclub.tj/UserProfile/get-my-profile`,{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setUser(data.data)
        } catch (error) {
            console.error(error);
        }
      }
      useEffect(()=>{
          getProfile()
      },[])

    return (
        <div className="flex justify-center">
            <div className="flex flex-col gap-[30px]">
                <h1 className="text-[20px] font-bold">Статус аккаунта</h1>
                <div className="w-[610px] h-[70px] rounded-2xl bg-gray-700 flex items-center gap-4 p-[0px_20px]">
                    <img src={`https://instagram-api.softclub.tj/images/${user.image}`} className="w-[50px] h-[50px] rounded-full" />
                    <div>
                        <h4 className="font-bold">{user.userName}</h4>
                        <h5 className="font-light">{user.userName}</h5>
                    </div>
                </div>
                <p className="text-[14px] font-light">
                    Посмотрите все действия, предпринятые Instagram в тех случаях, когда ваш аккаунт или <br />
                    контент нарушали наши нормы. Подробнее о статусе аккаунта
                </p>
                <button className="h-[20px] flex items-center gap-3">
                    <svg aria-label="Значок фото." className="x1lliihq x1n2onr6 xyb1xck" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                        <path d="M6.549 5.013A1.557 1.557 0 1 0 8.106 6.57a1.557 1.557 0 0 0-1.557-1.557Z" fill-rule="evenodd"></path>
                        <path d="m2 18.605 3.901-3.9a.908.908 0 0 1 1.284 0l2.807 2.806a.908.908 0 0 0 1.283 0l5.534-5.534a.908.908 0 0 1 1.283 0l3.905 3.905" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"></path>
                        <path d="M18.44 2.004A3.56 3.56 0 0 1 22 5.564h0v12.873a3.56 3.56 0 0 1-3.56 3.56H5.568a3.56 3.56 0 0 1-3.56-3.56V5.563a3.56 3.56 0 0 1 3.56-3.56Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                    </svg>
                    <p>Удалённый контент и проблемы при отправке сообщений</p>
                </button>
                <button className="h-[20px] flex items-center gap-3">
                    <svg aria-label='' className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                        <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path>
                    </svg>
                    <p>Функции, которыми вы можете пользоваться</p>
                </button>
            </div>
        </div>
    )
}