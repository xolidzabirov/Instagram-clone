"use client"

import ButtonFollow from "@/shared/ui/buttonFollow";
import axios from "axios";
import { useEffect, useState } from "react";



export default function PageHome() {
  // url api story
  let api = "https://instagram-api.softclub.tj/Story/get-stories"

  // url api user
  let apiUser = "https://instagram-api.softclub.tj/UserProfile/get-my-profile"

  // states
  let [stories, setStories] = useState([])
  let [myProfile, setMyProfile] = useState({})
  let [follow, setFollow] = useState(false)

  // get myProfile
  async function getMyProfile() {
    try {
      let { data } = await axios.get(apiUser)
      setMyProfile(data)
    } catch (error) {
      console.error(error);
    }
  }

  // get story
  async function getStories() {
    try {
      let { data } = await axios.get(api, {
        headers: { Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzaWQiOiI5ZjU1YzRmOC1jNDUzLTQzNWQtYmM1My01YTc3ZWYwY2ZkY2QiLCJuYW1lIjoic3RyaW5nIiwiZW1haWwiOiJzdHJpbmciLCJzdWIiOiI4ODg5YmViZC0zM2RjLTQxZjktOWIxMC01YjUxZmNlOWFiYWUuanBnIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiVXNlciIsImV4cCI6MTczOTI2NzUzNCwiaXNzIjoiaW5zdGFncmFtLWdyb3VwIiwiYXVkIjoiaW5zdGFncmFtLWFwaSJ9.Dr9GktvjKlzg5v_xEs0ZKyPx76u3R5pBQKY9OGwzxgc" }
      })
      setStories(data)
    } catch (error) {
      console.error(error);
    }
  }

  // Follow Function
  function Follow(){
    setFollow(true)
  }

  useEffect(() => {
    getStories()
  }, [])
  return <>
    <div className="flex justify-between w-[90%] m-[0px_35px] ">
      <div className="">
        <div className="flex items-center gap-[15px] m-[0px_40px] ">
          {
            stories.map((e: any) => {
              return <div className=" ">
                <img className="w-[65px] h-[65px] rounded-[50%] border border-solid border-gradient-to-r from-pink-500 to-yellow-500 " src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"} alt="" />
                <p className="text-center ">{e.userName}</p>
              </div>
            })
          }
        </div>
      </div>
      <div className="ml-[300px] ">
        <div className="">
          {

          }
        </div>
        <div className="flex items-center justify-between w-[90%] m-[10px_5px] mt-[20px] ">
          <p>Recommendations for you</p>
          <p>All</p>
        </div>
        <div className="flex items-center justify-between w-[340px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[50px] h-[50px] rounded-[50%] " src="https://media.istockphoto.com/id/520839324/photo/wild-elephant.jpg?s=612x612&w=0&k=20&c=jnDbuC5oqdaH_OCVsBGa19A5sCx7EVKj94DdVA6Xe0g=" alt="" />
            <div className="">

              <h2>gerometiric_</h2>
              <h4>Recommendations for you</h4>
            </div>
          </div>
          <ButtonFollow click={Follow} text={follow ? "Unfollow" : "Follow"} style={`text-white p-[1px_10px] rounded-[5px] ${follow ? "bg-white" : "bg-blue-500"} ${follow ? "text-blue-500" : "white"} ${follow ? "border border-solid border-blue-500" : "border-none"} `} />
        </div>
        <div className="flex items-center justify-between w-[340px] mt-[15px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[50px] h-[50px] rounded-[50%] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3HTgKkm-tBcNbiLG5eCL12nOngY_fEta2BA&s" alt="" />
            <div className="">

              <h2>gerometiric_</h2>
              <h4>Recommendations for you</h4>
            </div>
          </div>
          <ButtonFollow text="Follow" style="bg-blue-500 text-white p-[1px_10px] rounded-[5px] " />
        </div>
        <div className="flex items-center justify-between w-[340px] mt-[15px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[50px] h-[50px] rounded-[50%] " src="https://i.pinimg.com/736x/94/70/b6/9470b6ac2252a19e96f8529efde9ae85.jpg" alt="" />
            <div className="">

              <h2>gerometiric_</h2>
              <h4>Recommendations for you</h4>
            </div>
          </div>
          <ButtonFollow text="Follow" style="bg-blue-500 text-white p-[1px_10px] rounded-[5px] " />
        </div>
        <div className="flex items-center justify-between w-[340px] mt-[15px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[50px] h-[50px] rounded-[50%] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHbcEcPCuqkoEG5EGWJqwMiQhsAG0arqzhyA&s" alt="" />
            <div className="">

              <h2>gerometiric_</h2>
              <h4>Recommendations for you</h4>
            </div>
          </div>
          <ButtonFollow text="Follow" style="bg-blue-500 text-white p-[1px_10px] rounded-[5px] " />
        </div>
        <div className="flex items-center justify-between w-[340px] mt-[15px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[50px] h-[50px] rounded-[50%] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0AFXe4cEbUVUaPV6QtvUfTI04rq957UwDWA&s" alt="" />
            <div className="">

              <h2>gerometiric_</h2>
              <h4>Recommendations for you</h4>
            </div>
          </div>
          <ButtonFollow text="Follow" style="bg-blue-500 text-white p-[1px_10px] rounded-[5px] " />
        </div>
        <p className="w-[300px] mt-[40px] font-semibold text-[13px] text-gray-600 ">Information.Help.Press.API.Vacancies.Confidentiality.Terms and Conditions.Places.Language.Meta Verified</p>
        <p className="w-[180px] mt-[20px] font-semibold text-[13px] text-gray-600 ">© 2025 Instagram from Meta</p>
      </div>
    </div>
  </>
}