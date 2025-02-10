"use client"
import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useState } from 'react'

const Stories = () => {
    // url api story
    let api = "https://instagram-api.softclub.tj/Story/get-stories"

    // url api user
    let apiUser = "https://instagram-api.softclub.tj/UserProfile/get-my-profile"

    // states
    let [stories, setStories] = useState([])
    // let [myProfile, setMyProfile] = useState()

    // get myProfile
    //   async function getMyProfile() {
    //     try {
    //       let { data } = await axios.get(apiUser)
    //       setMyProfile(data)
    //     } catch (error) {
    //       console.error(error);
    //     }
    //   }

    // get story
    async function getStories() {
        try {
            let { data } = await axiosRequest.get(api, {
                headers: { Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzaWQiOiI5ZjU1YzRmOC1jNDUzLTQzNWQtYmM1My01YTc3ZWYwY2ZkY2QiLCJuYW1lIjoic3RyaW5nIiwiZW1haWwiOiJzdHJpbmciLCJzdWIiOiI4ODg5YmViZC0zM2RjLTQxZjktOWIxMC01YjUxZmNlOWFiYWUuanBnIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiVXNlciIsImV4cCI6MTczOTI2NzUzNCwiaXNzIjoiaW5zdGFncmFtLWdyb3VwIiwiYXVkIjoiaW5zdGFncmFtLWFwaSJ9.Dr9GktvjKlzg5v_xEs0ZKyPx76u3R5pBQKY9OGwzxgc" }
            })
            setStories(data)
        } catch (error) {
            console.error(error);
        }
    }


    useEffect(() => {
        getStories()
    }, [])

    return (
        <div>
            {stories.length === 0 ? (
                <p>Loading stories...</p>
            ) : (
                stories.map((e: any) => (
                    <div key={e.userName}>
                        <img
                            className="w-[65px] h-[65px] rounded-[50%] border border-solid border-gradient-to-r from-pink-500 to-yellow-500"
                            src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"}
                            alt=""
                        />
                        <p className="text-center">{e.userName}</p>
                    </div>
                ))
            )}
        </div>
    )
}

export default Stories
