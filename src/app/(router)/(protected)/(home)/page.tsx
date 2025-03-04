"use client"

import FollowingPost from "@/entities/home/followingPost";
import MyProfile from "@/entities/home/myProfile";
import Stories from "@/entities/home/stories";
import ButtonFollow from "@/shared/ui/buttonFollow";
import { useState } from "react";



export default function PageHome() {

  // states
  let [follow, setFollow] = useState(false)
  let [follow2, setFollow2] = useState(false)
  let [follow3, setFollow3] = useState(false)
  let [follow4, setFollow4] = useState(false)
  let [follow5, setFollow5] = useState(false)



  // Follow Function
  function Follow(){
    setFollow(!follow)
  }

  function Follow2(){
    setFollow2(!follow2)
  }

  function Follow3(){
    setFollow3(!follow3)
  }

  function Follow4(){
    setFollow4(!follow4)
  }
  
  function Follow5(){
    setFollow5(!follow5)
  }

  return <>
    <div className="flex justify-between w-[1000px] m-[0px_35px] ">
      <div className="relative w-[500px] xs:max-w-[300px] sm:max-w-[400px] md:max-w-[500px] left-[20px] s:left-[180px] l:left-[190px] xs:left-[200px] sm:left-[100px] md:left-[160px] lg:left-[20px] xl:left-[1px] ">
           <Stories />
           <FollowingPost />
      </div>
      <div className="w-[315px] relative left-[20px] top-[12px] hidden lg:block ">
        <div className="">
           <MyProfile />
        </div>
        <div className="flex items-center justify-between w-[90%] m-[10px_5px] mt-[20px] ">
          <p>Recommendations for you</p>
          <p>All</p>
        </div>
        <div className="flex items-center justify-between w-[315px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[42px] h-[42px] rounded-[50%] " src="https://media.istockphoto.com/id/520839324/photo/wild-elephant.jpg?s=612x612&w=0&k=20&c=jnDbuC5oqdaH_OCVsBGa19A5sCx7EVKj94DdVA6Xe0g=" alt="" />
            <div className="">

              <h2 className="font-semibold text-[15px] ">gerometiric_</h2>
              <h4 className="text-gray-500 text-[12px] ">Recommendations for...</h4>
            </div>
          </div>
          <ButtonFollow click={Follow} text={follow ? "Unfollow" : "Follow"} style={`p-[1px_10px] rounded-[5px] text-white ${follow ? "bg-white" : "bg-blue-500"} ${follow ? "text-blue-500" : "white"} ${follow ? "border border-solid border-blue-500" : "none"} `} />
        </div>
        <div className="flex items-center justify-between w-[315px] mt-[10px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[42px] h-[42px] rounded-[50%] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3HTgKkm-tBcNbiLG5eCL12nOngY_fEta2BA&s" alt="" />
            <div className="">

              <h2 className="font-semibold text-[15px] ">a_d_a_m__e_s_s__07</h2>
              <h4 className="text-gray-500 text-[12px] ">Recommendations for...</h4>
            </div>
          </div>
          <ButtonFollow click={Follow2} text={follow2 ? "Unfollow" : "Follow"} style={`p-[1px_10px] rounded-[5px] text-white ${follow2 ? "bg-white" : "bg-blue-500"} ${follow2 ? "text-blue-500" : "white"} ${follow2 ? "border border-solid border-blue-500" : "none"} `} />
        </div>
        <div className="flex items-center justify-between w-[315px] mt-[10px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[42px] h-[42px] rounded-[50%] " src="https://i.pinimg.com/736x/94/70/b6/9470b6ac2252a19e96f8529efde9ae85.jpg" alt="" />
            <div className="">

              <h2 className="font-semibold text-[15px] ">mehak10.06</h2>
              <h4 className="text-gray-500 text-[12px] ">Recommendations for...</h4>
            </div>
          </div>
          <ButtonFollow click={Follow3} text={follow3 ? "Unfollow" : "Follow"} style={`p-[1px_10px] rounded-[5px] text-white ${follow3 ? "bg-white" : "bg-blue-500"} ${follow3 ? "text-blue-500" : "white"} ${follow3 ? "border border-solid border-blue-500" : "none"} `} />
        </div>
        <div className="flex items-center justify-between w-[315px] mt-[15px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[45px] h-[45px] rounded-[50%] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHbcEcPCuqkoEG5EGWJqwMiQhsAG0arqzhyA&s" alt="" />
            <div className="">

              <h2 className="font-semibold text-[15px] ">youcef.mdni</h2>
              <h4 className="text-gray-500 text-[12px] ">Recommendations for...</h4>
            </div>
          </div>
          <ButtonFollow click={Follow4} text={follow4 ? "Unfollow" : "Follow"} style={`p-[1px_10px] rounded-[5px] text-white ${follow4 ? "bg-white" : "bg-blue-500"} ${follow4 ? "text-blue-500" : "white"} ${follow4 ? "border border-solid border-blue-500" : "none"} `} />
        </div>
        <div className="flex items-center justify-between w-[315px] mt-[15px] ">
          <div className="flex items-center gap-[10px] ">
            <img className="w-[45px] h-[45px] rounded-[50%] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0AFXe4cEbUVUaPV6QtvUfTI04rq957UwDWA&s" alt="" />
            <div className="">

              <h2 className="font-semibold text-[15px] ">gerometiric_</h2>
              <h4 className="text-gray-500 text-[12px] ">Recommendations for...</h4>
            </div>
          </div>
          <ButtonFollow click={Follow5} text={follow5 ? "Unfollow" : "Follow"} style={`p-[1px_10px] rounded-[5px] text-white ${follow5 ? "bg-white" : "bg-blue-500"} ${follow5 ? "text-blue-500" : "white"} ${follow5 ? "border border-solid border-blue-500" : "none"} `} />
        </div>
        <p className="w-[280px] mt-[15px] font-semibold text-[13px] text-gray-600 ">Information.Help.Press.API.Vacancies.Confidentiality.Terms and Conditions.Places.Language.Meta Verified</p>
        <p className="w-[180px] mt-[10px] font-semibold text-[13px] text-gray-600 ">© 2025 Instagram from Meta</p>
      </div>
    </div>
  </>
}