"use client";

import { axiosRequest } from "@/shared/utils/axiosRequest";
import { getToken } from "@/shared/utils/token";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import React from 'react'
import Link from "next/link";
import { useRouter } from "next/router";
// import { Link } from "lucide-react";

const LayoutForPosts = ({ children }) => {
    const { profId } = useParams();
    const myId = getToken().sid;
    const idx = profId
    const [user, setUser] = useState<any>({});
    // {
    //   userName: 'll.anuwwoh.ll',
    //   publications: [],
    //   publicationcCount: 2,
    //   followersCount: 100,
    //   followingCount: 200,
    //   firstName: 'anuww.o8',
    //   bio: 'you only live once💙🤲'
    // }
    useEffect(() => {
        async function getProfile() {
            if (profId === myId) {
                try {
                    const { data } = await axiosRequest.get("/UserProfile/get-my-profile");
                    setUser(data.data);
                    console.log(data.data);
                } catch (error) {
                    console.error(error);
                }
            }
        }

        if (profId) {
            getProfile();
        }
    }, [profId, myId]);

    return (
        <div className="w-[1000px] mx-[135px] text-white">
            <div className="top flex justify-center items-center gap-[100px]">
                <img className='w-[160px] rounded-[150px] bg-white h-[160px] border-2' src='https://instagram.fbel6-1.fna.fbcdn.net/v/t51.2885…HdzqenH3sFKbZRPHSZ6mBA&oe=67AF93E8&_nc_sid=6d62aa' alt="alo" />
                <div className="right">
                    <div className="flex gap-[20px] items-center">
                        <p className="text-[20px]">{user.userName}</p>
                        <button className="bg-[#575757] p-[4px_15px] rounded-lg">Редактировать профиль</button>
                        <button className="bg-[#575757] p-[4px_15px] rounded-lg">Посмотреть архив</button>
                        <svg aria-label="Параметры" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="28" role="img" viewBox="0 0 24 24" width="28">
                            <circle cx="12" cy="12" fill="none" r="8.635" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></circle>
                            <path d="M14.232 3.656a1.269 1.269 0 0 1-.796-.66L12.93 2h-1.86l-.505.996a1.269 1.269 0 0 1-.796.66m-.001 16.688a1.269 1.269 0 0 1 .796.66l.505.996h1.862l.505-.996a1.269 1.269 0 0 1 .796-.66M3.656 9.768a1.269 1.269 0 0 1-.66.796L2 11.07v1.862l.996.505a1.269 1.269 0 0 1 .66.796m16.688-.001a1.269 1.269 0 0 1 .66-.796L22 12.93v-1.86l-.996-.505a1.269 1.269 0 0 1-.66-.796M7.678 4.522a1.269 1.269 0 0 1-1.03.096l-1.06-.348L4.27 5.587l.348 1.062a1.269 1.269 0 0 1-.096 1.03m11.8 11.799a1.269 1.269 0 0 1 1.03-.096l1.06.348 1.318-1.317-.348-1.062a1.269 1.269 0 0 1 .096-1.03m-14.956.001a1.269 1.269 0 0 1 .096 1.03l-.348 1.06 1.317 1.318 1.062-.348a1.269 1.269 0 0 1 1.03.096m11.799-11.8a1.269 1.269 0 0 1-.096-1.03l.348-1.06-1.317-1.318-1.062.348a1.269 1.269 0 0 1-1.03-.096" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"></path>
                        </svg>
                    </div>
                    <div className="flex gap-[50px] text-[18px] my-[20px]">
                        <p>{user.postCount} публикаций</p>
                        <p>{user.subscribersCount} подписчиков</p>
                        <p>{user.subscriptionsCount} подписок</p>
                    </div>
                    <p className="text-[16.5px] font-medium">{user.firstName}</p>
                    <p className="text-[16.5px]">{user.about}</p>
                </div>
            </div>
            <div className="m-[50px_40px] mb-[55px]">
                <div className="border-[1px] border-[grey] h-[87px] w-[87px] rounded-[150px] p-[3px]">
                    <div className="bg-[#1e1e1e] h-[80px] w-[80px] rounded-[150px] flex justify-center items-center">
                        <svg aria-label="Значок Плюс" className="x1lliihq x1n2onr6 text-[grey] x10xgr34" fill="currentColor" height="44" role="img" viewBox="0 0 24 24" width="44">
                            <path d="M21 11.3h-8.2V3c0-.4-.3-.8-.8-.8s-.8.4-.8.8v8.2H3c-.4 0-.8.3-.8.8s.3.8.8.8h8.2V21c0 .4.3.8.8.8s.8-.3.8-.8v-8.2H21c.4 0 .8-.3.8-.8s-.4-.7-.8-.7z"></path>
                        </svg>
                    </div>
                    <p className="text-[14px] text-center my-[14px]">Добавить</p>
                </div>
            </div>
            <div className="flex gap-[50px] border-t-[1px] justify-center text-center">
                <div><Link className="flex text-white items-center py-[15px] border-t-[1.5px] border-white text-[17px] gap-[8px]" href={`/${idx}`}>
                    <svg aria-label className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="15" role="img" viewBox="0 0 24 24" width="15">
                        <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>
                    </svg>
                    Публикации</Link></div>
                <div><Link className="flex text-[grey] items-center py-[15px] text-[17px] gap-[8px]" href={`/${idx}/saved`}>
                    <svg aria-label className="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="15" role="img" viewBox="0 0 24 24" width="15">
                        <polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polygon>
                    </svg>
                    Сохраненное</Link></div>
                <div><Link className="flex text-[grey] items-center py-[15px] text-[17px] gap-[8px]" href={`/${idx}/tagged`}>
                    <svg aria-label className="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="14" role="img" viewBox="0 0 24 24" width="14">
                        <path d="M10.201 3.797 12 1.997l1.799 1.8a1.59 1.59 0 0 0 1.124.465h5.259A1.818 1.818 0 0 1 22 6.08v14.104a1.818 1.818 0 0 1-1.818 1.818H3.818A1.818 1.818 0 0 1 2 20.184V6.08a1.818 1.818 0 0 1 1.818-1.818h5.26a1.59 1.59 0 0 0 1.123-.465Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                        <path d="M18.598 22.002V21.4a3.949 3.949 0 0 0-3.948-3.949H9.495A3.949 3.949 0 0 0 5.546 21.4v.603" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                        <circle cx="12.072" cy="11.075" fill="none" r="3.556" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></circle>
                    </svg>
                    Отметки</Link></div>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
}

export default LayoutForPosts