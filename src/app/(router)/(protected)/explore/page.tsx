'use client'

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/shared/ui/carousel";
import axios from "axios";
import { Video } from "lucide-react";
import { useEffect, useState } from "react"
let url = `https://instagram-api.softclub.tj`
let arr = [1, 2, 3, 4, 5, 6]

const getMediaType = (file: string) => {
  if (!file) return "unknown";
  const ext = file.split(".").pop()?.toLowerCase() || "";
  if (["mp4", "webm", "ogg"].includes(ext)) return "video";
  if (["mp3", "wav", "ogg"].includes(ext)) return "audio";
  if (["jpg", "jpeg", "png", "webp", "svg"].includes(ext)) return "image";

  return "unknown";
};


export default function PageExplore() {
  const [data, setData] = useState([])
  const [play, setPlay] = useState<boolean>(false)
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [post, setPost] = useState<any>([])


  async function get() {
    try {
      let { data } = await axios.get(`${url}/Post/get-posts?PageSize=60`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`
        }
      })
      setData(data.data)
    } catch (error) {
      console.error("Error request" + error);
    }
  }

  console.log(post);
  useEffect(() => {
    get()
  }, [])



  return <>
    <div className="ml-[100px] m-auto relative z-50">

      <div className="w-[1100px] grid grid-cols-3 p-2 m-auto gap-2 bg-gray-400">
        {data.map((e: any, i) => {
          return <div className="cursor-pointer" onClick={() => {
            setModal(true)
            setPost(e)
            console.log(e.images[0])
          }} key={e.postid}>
            {e.images[0].endsWith("mp4") ? <div className="relative"><video className="relative object-cover h-[350px] w-[350px] border" src={`${url}/images/${e.images[0]}`}></video>
              <svg aria-label="Reels" className="x1lliihq absolute top-2 left-3 x1n2onr6 x5n08af" fill="white" height="24" role="img" viewBox="0 0 24 24" width="24" > <title>Reels</title> <path d="m12.823 1 2.974 5.002h-5.58l-2.65-4.971c.206-.013.419-.022.642-.027L8.55 1Zm2.327 0h.298c3.06 0 4.468.754 5.64 1.887a6.007 6.007 0 0 1 1.596 2.82l.07.295h-4.629L15.15 1Zm-9.667.377L7.95 6.002H1.244a6.01 6.01 0 0 1 3.942-4.53Zm9.735 12.834-4.545-2.624a.909.909 0 0 0-1.356.668l-.008.12v5.248a.91.91 0 0 0 1.255.84l.109-.053 4.545-2.624a.909.909 0 0 0 .1-1.507l-.1-.068-4.545-2.624Zm-14.2-6.209h21.964l.015.36.003.189v6.899c0 3.061-.755 4.469-1.888 5.64-1.151 1.114-2.5 1.856-5.33 1.909l-.334.003H8.551c-3.06 0-4.467-.755-5.64-1.889-1.114-1.15-1.854-2.498-1.908-5.33L1 15.45V8.551l.003-.189Z" fill-rule="evenodd"></path> </svg>
            </div>
              : <img className="object-cover border w-[350px] h-[350px] relative" src={`${url}/images/${e.images[0]}`} />}
          </div>
        })}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <button onClick={() => setModal(false)} className="absolute top-4 right-4 text-2xl font-semibold"> &times;</button>
          <div className="bg-white rounded-lg shadow-lg relative w-[160vh] h-[95vh] flex items-start">
            {post.images.length == 1 ? <div className="h-[95vh] text-center w-[50%] bg-black flex items-center overflow-hidden justify-center">
              {getMediaType(post.images[0]) === "video" && <video loop muted={play} autoPlay className="h-[95vh] w-[100%]" src={`${url}/images/${post.images[0]}`}></video>}
              {getMediaType(post.images[0]) === "image" && <img className="" src={`${url}/images/${post.images[0]}`} />}
            </div> :
              <Carousel className="h-[95vh] text-center w-[50%] bg-black overflow-hidden">
                <CarouselPrevious />
                <CarouselContent>
                  {post.images.map((e: any) => {
                    return <CarouselItem className="h-[95vh] text-center w-[50%] bg-black flex items-center justify-center">
                      {getMediaType(post.images[0]) === "video" && <video loop autoPlay={play} className="h-[95vh] w-[100%]" src={`${url}/images/${e}`}></video>}
                      {getMediaType(post.images[0]) === "image" && <img className="" src={`${url}/images/${e}`} />}
                    </CarouselItem>
                  })}
                </CarouselContent>
                <CarouselNext />
              </Carousel>}

            <section className="w-[50%] p-4 text-black font-normal">
              <div className="flex w-[100%] items-center gap-3">
                <img className="w-[50px] h-[50px] rounded-full" src={post.userImage ? `${url}/images/${post.userImage}` : "https://avatars.mds.yandex.net/i?id=9f49556a787aface1e0687b3bc1a381db206b3df-10105725-images-thumbs&n=13"} alt="" />
                <p className="text-[20px] font-semibold">{post.userName}</p>
                <button className="text-[29ox] font-semibold text-blue-600 ml-4">Subscribe</button>
              </div>
              <hr className="mt-2" />
              <div className="mt-[20px]">
                {post.comments.map((e: any) => {
                  return <div className="flex gap-2 items-center mt-[20px]">
                    <img className="w-[40px] h-[40px] rounded-full" src={e.userImage ? `${url}/images/${e.userImage}` : "https://avatars.mds.yandex.net/i?id=9f49556a787aface1e0687b3bc1a381db206b3df-10105725-images-thumbs&n=13"} alt="" />
                    <p className="text-[20px] font-semibold">{e.userName}</p>
                    <p>{e.comment}</p>
                  </div>
                })}
              </div>
            </section>
          </div>
        </div>
      )}

    </div>
  </>
}