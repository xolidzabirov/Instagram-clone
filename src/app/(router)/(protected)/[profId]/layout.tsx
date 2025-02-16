"use client";

import { axiosRequest } from "@/shared/utils/axiosRequest";
import { getToken } from "@/shared/utils/token";
import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import React from 'react'
import Link from "next/link";

import { Button } from "@/shared/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { CalendarDays, User, UserRoundPlus } from "lucide-react";
// import { Label } from "@/shared/ui/label"
// import { Link } from "lucide-react";

const LayoutForPosts = ({ children }: any) => {
    const { profId } = useParams();
    const myId = getToken().sid;
    const idx = profId
    const [user, setUser] = useState<any>({});
    useEffect(() => {
        async function getProfile() {
            if (profId === myId) {
                try {
                    const { data } = await axiosRequest.get("/UserProfile/get-my-profile");
                    setUser(data.data);
                } catch (error) {
                    console.error(error);
                }
            }
            else {
                try {
                    const { data } = await axiosRequest.get(`/UserProfile/get-user-profile-by-id?id=${profId}`)
                    setUser(data.data);
                    console.log(data.data);
                    IsFollow()
                } catch (error) {
                    console.error(error);
                }
            }
        }

        if (profId) {
            getProfile();
        }
    }, [profId, myId]);
    const [followed, setFollowed] = useState<boolean>()
    async function IsFollow() {
        try {
            const { data } = await axiosRequest.get(`UserProfile/get-is-follow-user-profile-by-id?followingUserId=${idx}`)
            setFollowed(data.data.isSubscriber)
            console.log(data.data.isSubscriber);

        } catch (error) {
            console.error(error);
        }
    }
    const [subs, setSubs] = useState([])
    const [sub, setSub] = useState([])
    async function getSubscribers(id: any) {
        try {
            const { data } = await axiosRequest.get(`FollowingRelationShip/get-subscribers?UserId=${id}`);
            setSubs(data.data)
        } catch (error) {
            console.error(error);
        }
    }
    async function getSubscriptions(id: any) {
        try {
            const { data } = await axiosRequest.get(`FollowingRelationShip/get-subscriptions?UserId=${id}`);
            setSub(data.data)
        } catch (error) {
            console.error(error);
        }
    }
    const data = new Date(user.dateUpdated)
    const [month, setMonth] = useState<any>()
    function getDate() {
        const cal = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
        setMonth(cal[data.getMonth()])
        console.log(month)
    }
    const [isfollow, setIsFollow] = useState<boolean>(true)
    async function delFollow(id: any) {
        try {
            await axiosRequest.delete(`FollowingRelationShip/delete-following-relation-ship?followingUserId=${id}`)
            setIsFollow(false)
            getSubscriptions(idx)
        } catch (error) {
            console.error(error);
        }
    }
    let rout = usePathname()
    const [show, setShow] = useState<boolean>(false)
    async function ShowUsers() {
        setShow(!show)
        if (show) {
            try {

            } catch (error) {

            }
        }
    }
    async function addFollowing() {
        try {
            await axiosRequest.post(`FollowingRelationShip/add-following-relation-ship?followingUserId=${idx}`)
            setFollowed(true)
        } catch (error) {
            console.error(error);
        }
    }
    return (
        <div className="md:w-[1000px] w-[100%] dark:text-[white] md:ml-[10%] flex flex-wrap justify-center text-black">
            <div className="top w-[100%] flex justify-center items-center md:gap-[100px] gap-[20px]">
                <img className='md:w-[150px] w-[80px] md:h-[150px] h-[80px] rounded-[150px]' src={`https://instagram-api.softclub.tj/images/${user.image}`} alt="alo" />
                <div className="right text-[14px] md:text-[16px]">
                    <div className="md:flex flex md:flex-nowrap gap-[10px] items-center">
                        <Dialog>
                            <DialogTrigger asChild>
                                <p onClick={() => getDate()} className="text-[20px] mr-[15px] hover:cursor-pointer">{user.userName}</p>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[430px]">
                                <DialogHeader>
                                    <DialogTitle className="text-[17px] text-center">Об эттом аккаунте</DialogTitle>
                                </DialogHeader>
                                <img className="w-[80px] h-[80px] m-auto rounded-[150px]" src={`https://instagram-api.softclub.tj/images/${user.image}`} alt="" />
                                <h1 className="text-center text-[20px] font-medium">{user.userName}</h1>
                                <p className="text-center text-[#a8a8a8] text-[13px]">Чтобы обеспечить подлинность информации в сообществе, <br /> мы отображаем сведения об аккаунтах в Instagram. <br /> <a className="text-[lightblue]" href="">Причины, почему эта информация важна.</a> </p>
                                <div className="flex items-center gap-[10px]">
                                    <CalendarDays />
                                    <h1 className="text-[16px]">Дата присоединения <br /> <span className="text-[14px] text-[grey]">{month} {data.getFullYear()}г</span></h1>
                                </div>
                                <div className="flex items-center gap-[10px]">
                                    <User />
                                    <div className="flex w-[90%] items-center justify-between">
                                        <h1 className="text-[16px]">Предыдущие имена пользователя</h1>
                                        <span>4</span>
                                    </div>
                                </div>
                                <DialogFooter className="sm:justify-start">
                                    <DialogClose asChild>
                                        <Button type="button" className="w-[100%]" variant="secondary">
                                            Закрыть
                                        </Button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        {profId == myId ? <button className="dark:bg-[#575757] bg-[lightgrey] md:p-[4px_15px] p-[1px_8px]  rounded-lg"><Link href={'/settings'}>Редактировать профиль</Link></button> :
                            <div>
                                {!followed ? <button onClick={addFollowing} className="bg-[#007bfc] text-white p-[4px_18px] rounded-lg">Подписаться</button> :
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <button className="dark:bg-[#575757] bg-[lightgrey] p-[4px_15px] rounded-lg">Подписки</button>
                                        </DialogTrigger>
                                        <DialogContent className="sm:max-w-[425px] bg-[white] dark:bg-[#2f2f2f]">
                                            <DialogTitle></DialogTitle>
                                            <img className="w-[60px] h-[60px] m-auto rounded-[150px]" src={`https://instagram-api.softclub.tj/images/${user.image}`} alt="" />
                                            <h1 className="text-center font-medium">{user.userName}</h1>
                                            <p className="py-[5px] hover:cursor-pointer text-[15px]">Добавьте полӣзователей в список близких друзей</p>
                                            <p className="py-[5px] hover:cursor-pointer text-[15px]">Добавить в избранное</p>
                                            <p className="py-[5px] hover:cursor-pointer text-[15px]">Выключить уведомления</p>
                                            <p className="py-[5px] hover:cursor-pointer text-[15px]">Ограничить</p>
                                            <DialogFooter className="sm:justify-start">
                                                <DialogClose asChild>
                                                    <p onClick={() => { delFollow(idx), IsFollow() }} className="py-[5px] hover:cursor-pointer text-[15px]">Отменить подписку</p>
                                                </DialogClose>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                }
                            </div>
                        }
                        <button className="dark:bg-[#575757] bg-[lightgrey] md:p-[4px_15px] p-[1px_8px] rounded-lg"><Link href={`${profId == myId ? '/archive' : `/chats`}`}>{profId == myId ? 'Посмотреть архив' : 'Отправить сообщение'}</Link></button>
                        {profId != myId && <div onClick={() => ShowUsers()} className=" dark:text-white hover:cursor-pointer dark:bg-[#575757] bg-[lightgrey] text-black p-[6px_9px] rounded-lg">
                            {show ? <UserRoundPlus size={18} color="#ffffff" strokeWidth={2.60} absoluteStrokeWidth /> : <UserRoundPlus size={18} />}
                        </div>}
                        <Dialog>
                            <DialogTrigger asChild>
                                {profId == myId ? <svg aria-label="Параметры" className="x1lliihq x1n2onr6 x5n08af hover:cursor-pointer md:block hidden" fill="currentColor" height="28" role="img" viewBox="0 0 24 24" width="28">
                                    <circle cx="12" cy="12" fill="none" r="8.635" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></circle>
                                    <path d="M14.232 3.656a1.269 1.269 0 0 1-.796-.66L12.93 2h-1.86l-.505.996a1.269 1.269 0 0 1-.796.66m-.001 16.688a1.269 1.269 0 0 1 .796.66l.505.996h1.862l.505-.996a1.269 1.269 0 0 1 .796-.66M3.656 9.768a1.269 1.269 0 0 1-.66.796L2 11.07v1.862l.996.505a1.269 1.269 0 0 1 .66.796m16.688-.001a1.269 1.269 0 0 1 .66-.796L22 12.93v-1.86l-.996-.505a1.269 1.269 0 0 1-.66-.796M7.678 4.522a1.269 1.269 0 0 1-1.03.096l-1.06-.348L4.27 5.587l.348 1.062a1.269 1.269 0 0 1-.096 1.03m11.8 11.799a1.269 1.269 0 0 1 1.03-.096l1.06.348 1.318-1.317-.348-1.062a1.269 1.269 0 0 1 .096-1.03m-14.956.001a1.269 1.269 0 0 1 .096 1.03l-.348 1.06 1.317 1.318 1.062-.348a1.269 1.269 0 0 1 1.03.096m11.799-11.8a1.269 1.269 0 0 1-.096-1.03l.348-1.06-1.317-1.318-1.062.348a1.269 1.269 0 0 1-1.03-.096" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"></path>
                                </svg> : <p className="text-[14px] hover:cursor-pointer">• • •</p>}
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] dark:bg-[#2f2f2f] bg-[white]">
                                {profId == myId ? <ul>
                                    <li className="text-center pb-[10px] hover:cursor-pointer border-[grey] border-b-[1px]">Приложения и сайты</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">QR-код</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Уведомления</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Найстройки</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Meta Verified</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Родительский контроль</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Входы в аккаунт</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Выйти</li>
                                </ul> : <ul>
                                    <li className="text-center pb-[10px] text-[red] font-medium hover:cursor-pointer border-[grey] border-b-[1px]">Заблокировать</li>
                                    <li className="text-center py-[13px] text-[red] font-medium hover:cursor-pointer border-[grey] border-b-[1px]">Ограничить</li>
                                    <li className="text-center py-[13px] text-[red] font-medium hover:cursor-pointer border-[grey] border-b-[1px]">Пожаловаться</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Поделиться...</li>
                                    <li className="text-center py-[13px] hover:cursor-pointer border-[grey] border-b-[1px]">Об аккаунте</li>
                                </ul>}
                            </DialogContent>
                        </Dialog>
                    </div>
                    <div className="flex gap-[30px] md:gap-[50px] md:text-[18px] text-center text-[14px] my-[20px]">
                        <p>{user.postCount} публикаций</p>
                        <Dialog>
                            <DialogTrigger asChild>
                                <p onClick={() => getSubscribers(idx)} className="hover:cursor-pointer">{user.subscribersCount} подписчиков</p>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] dark:bg-[#2f2f2f] bg-[white]">
                                <DialogHeader>
                                    <DialogTitle className="text-center border-b-[1px] border-white pb-[15px]">Подписчики</DialogTitle>
                                    <div className="p-[4px_10px] dark:bg-[#505050] bg-[#d3d3d34f] rounded-[5px]">
                                        <input className="dark:bg-[#ffffff00] bg-[#ffffff00] w-[100%]" type="search" placeholder="Поиск" />
                                    </div>
                                </DialogHeader>
                                {/* <div className="h-[280px] overflow-y-hidden"> */}
                                {subs ? <div className="flex flex-col max-h-[280px] overflow-y-scroll">
                                    {subs.map((item: any) => (
                                        <div key={item.id} className="flex my-[5px] flex-shrink-0 justify-between items-center">
                                            <div className="flex items-center gap-[10px]">
                                                <img className='w-[55px] h-[55px] rounded-[150px] border-2' src={`https://instagram-api.softclub.tj/images/${item.userShortInfo.userPhoto}`} alt="alo" />
                                                <div className="leading-[20px]">
                                                    <p className="font-medium text-[17px]"><Link href={`/${item.userShortInfo.userId}`}>{item.userShortInfo.userName}</Link></p>
                                                    <p className="text-[#a1a1a1] font-[400]">{item.userShortInfo.fullname}</p>
                                                </div>
                                            </div>
                                            <button className="dark:bg-[#4c4c4c] bg-[#e8e8e8] p-[5px_15px] rounded-[8px]">Удалить</button>
                                        </div>
                                    ))}
                                </div> : <div></div>}
                                {/* </div> */}
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <p onClick={() => getSubscriptions(idx)} className="hover:cursor-pointer">{user.subscriptionsCount} подписок</p>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] bg-[white] dark:bg-[#2f2f2f]">
                                <DialogHeader>
                                    <DialogTitle className="text-center text-[17px] border-b-[1px] border-white pb-[15px]">Ваши подписки</DialogTitle>
                                    <div className="p-[4px_10px] dark:bg-[#505050] bg-[#d3d3d34f] rounded-[5px]">
                                        <input className="dark:bg-[#ffffff00] bg-[#ffffff00] w-[100%]" type="search" placeholder="Поиск" />
                                    </div>
                                </DialogHeader>
                                {sub ? <div className="flex flex-col overflow-y-scroll h-[280px]">
                                    {sub.map((item: any) => (
                                        <div key={item.id} className="flex my-[5px] justify-between items-center">
                                            <div className="flex items-center gap-[10px]">
                                                <img className='w-[55px] h-[55px] rounded-[150px] border-2' src={`https://instagram-api.softclub.tj/images/${item.userShortInfo.userPhoto}`} alt="alo" />
                                                <div className="leading-[20px]">
                                                    <p className="font-medium text-[17px]"><Link href={`/${item.userShortInfo.userId}`}>{item.userShortInfo.userName}</Link></p>
                                                    <p className="text-[#a1a1a1] font-[400]">{item.userShortInfo.fullname}</p>
                                                </div>
                                            </div>
                                            <button onClick={() => delFollow(item.userShortInfo.userId)} className="dark:bg-[#4c4c4c] bg-[#e8e8e8] p-[5px_15px] rounded-[8px]">{isfollow ? 'Подписки' : 'Подписаться'}</button>
                                        </div>
                                    ))}
                                </div> : <div></div>}
                            </DialogContent>
                        </Dialog>
                    </div>
                    <p className="text-[16.5px] font-medium">{user.firstName}</p>
                    <p className="text-[16.5px]">{user.about}</p>
                </div>
            </div>
            <div className="m-[50px_40px] w-[100%] mb-[55px]">
                <div className="border-[1px] border-[grey] md:h-[87px] h-[50px] md:w-[87px] w-[50px] rounded-[150px] p-[3px]">
                    <div className="dark:bg-[#1e1e1e] bg-[lightgrey] md:h-[80px] h-[42px] md:w-[80px] w-[42px] rounded-[150px] flex justify-center items-center">
                        <svg aria-label="Значок Плюс" className="x1lliihq x1n2onr6 text-[grey] md:w-[44px] w-[20px] md:h-[44px] h-[20px] x10xgr34" fill="currentColor" height="44" role="img" viewBox="0 0 24 24" width="44">
                            <path d="M21 11.3h-8.2V3c0-.4-.3-.8-.8-.8s-.8.4-.8.8v8.2H3c-.4 0-.8.3-.8.8s.3.8.8.8h8.2V21c0 .4.3.8.8.8s.8-.3.8-.8v-8.2H21c.4 0 .8-.3.8-.8s-.4-.7-.8-.7z"></path>
                        </svg>
                    </div>
                    <p className="md:text-[14px] text-[12px] text-center my-[14px]">Добавить</p>
                </div>
            </div>
            <div className="flex gap-[50px] w-[100%] border-t-[1px] justify-center text-center">
                <div><Link className={`flex text-[grey] ${rout == `/${idx}` && 'dark:text-white text-black border-t-[1.50px] border-black dark:border-white'} items-center py-[15px] text-[17px] gap-[8px]`} href={`/${idx}`}>
                    <svg aria-label className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="15" role="img" viewBox="0 0 24 24" width="15">
                        <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>
                    </svg>
                    Публикации</Link></div>
                <div className={`${profId === myId ? 'block' : 'hidden'} md:block hidden`}><Link className={`flex text-[grey] ${rout == `/${idx}/saved` && 'dark:text-white text-black border-t-[1.50px] border-black dark:border-white'} items-center py-[15px] text-[17px] gap-[8px]`} href={`/${idx}/saved`}>
                    <svg aria-label className="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="15" role="img" viewBox="0 0 24 24" width="15">
                        <polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polygon>
                    </svg>
                    Сохраненное</Link></div>
                <div><Link className={`flex text-[grey] ${rout == `/${idx}/tagged` && 'dark:text-white text-black border-t-[1.50px] border-black dark:border-white'} items-center py-[15px] text-[17px] gap-[8px]`} href={`/${idx}/tagged`}>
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