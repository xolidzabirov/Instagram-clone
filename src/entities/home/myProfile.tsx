"use client"

import { axiosRequest } from '@/shared/utils/axiosRequest'
import { getToken } from '@/shared/utils/token'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'


const MyProfile = () => {
    // url api user
    let apiUser = "https://instagram-api.softclub.tj/UserProfile/get-my-profile"

    let myId = getToken()?.sid;

    // states
    let [myProfile, setMyProfile] = useState<any>(null)

    //get myProfile
    async function getMyProfile() {
        try {
            let { data } = await axiosRequest.get(apiUser)
            console.log(data)
            setMyProfile(data.data)
        } catch (error) {
            console.error(error);
        }
    }
    console.log(myProfile);



    // useEffect
    useEffect(() => {
        getMyProfile()
    }, [])
    return (
        <Link href={`/${myId}`}>
            <div>
                {
                    myProfile && (
                        <div className="flex items-center justify-between ">
                            <div className="flex items-center gap-[25px] ">
                                <img className='w-[45px] h-[45px] rounded-[50%] ' src={myProfile.image ? `https://instagram-api.softclub.tj/images/${myProfile.image}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"} alt="" />
                                <div className="">
                                    <h2>{myProfile.firstName}</h2>
                                    <h2>{myProfile.userName}</h2>
                                </div>
                            </div>
                            <button className='bg-blue-600 text-[white] p-[3px_15px] rounded-[5px] '>Switch</button>
                        </div>
                    )
                }
            </div>
        </Link>
    )
}

export default MyProfile
