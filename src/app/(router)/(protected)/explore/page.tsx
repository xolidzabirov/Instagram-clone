"use client";

import Post from "@/entities/post/post";
import { Button } from "@/shared/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/ui/carousel";
import { axiosRequest } from "@/shared/utils/axiosRequest";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
let url = `https://instagram-api.softclub.tj`;

const getMediaType = (file: string) => {
  if (!file) return "unknown";
  const ext = file.split(".").pop()?.toLowerCase() || "";
  if (["mp4", "webm", "ogg"].includes(ext)) return "video";
  if (["jpg", "jpeg", "png", "webp", "svg"].includes(ext)) return "image";
  return "unknown";
};

export default function PageExplore() {
  const [data, setData] = useState<any>([]);
  const [users, setUsers] = useState<any>([]);
  const [modal, setModal] = useState(false);
  const [like, setLike] = useState(false);
  const [post, setPost] = useState<any>([]);
  const [likeCount, setLikeCount] = useState<number>(0);
  const [sound, setSound] = useState<boolean>(false);
  const [commentValue, setCommentValue] = useState<string>("");
  const [comments, setComments] = useState<any>([]);
  const [index, setIndex] = useState<number>(0);
  const [shareModal, setShareModal] = useState<boolean>(false);

  const videoRef = useRef<any>(null);
  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

  async function addCommentFunc() {
    let newComment = {
      comment: commentValue,
      postId: post.postId,
    };
    try {
      await axiosRequest.post(`${url}/Post/add-comment`, newComment);
    } catch (error) {
      console.error(error);
    }
    setComments([
      ...comments,
      {
        userImage: post.userImage,
        userName: post.userName,
        comment: commentValue,
      },
    ]);
    setCommentValue("");
  }


  async function getUsers() {
    try {
      let { data } = await axiosRequest.get(
        `${url}/User/get-users?PageSize=10`
      );
      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function favoriteFunc() {
    try {
      await axiosRequest.post(`${url}/Post/add-post-favorite`, post.postId)
    } catch (error) {
      console.error(error);
    }
  }

  async function get() {
    try {
      let { data } = await axiosRequest.get(`/Post/get-posts?PageSize=78`);
      setData(data.data);
    } catch (error) {
      console.error("Error request" + error);
    }
  }

  console.log(data);
  useEffect(() => {
    get();
    getUsers();
  }, []);

  return (
    <>
      <div className="relative z-50 max-w-[1100px]">
        <div className="w-[100%] xs:w-[1000px] grid xs:grid-cols-3 grid-cols-3 border-none p-2 m-auto gap-2 bg-gray-400">
          {data.map((e: any, i: number) => {
            return (<div
              className="cursor-pointer border-none rounded-md" onClick={() => {
                setModal(true);
                setPost(e);
                setLike(e.postLike);
                setLikeCount(e.postLikeCount);
                setComments(e.comments);
                setIndex(i);
              }}
              key={e.postid}>
              {e.images[0].endsWith("mp4") ? (
                <div className="relative">
                  <video className="relative object-cover h-[150px] w-[170px] xs:h-[350px] xs:w-[350px]" src={`${url}/images/${e.images[0]}`} ></video>
                  <svg aria-label="Reels" className="x1lliihq absolute top-2 left-3 x1n2onr6 x5n08af" fill="white" height="24" role="img" viewBox="0 0 24 24" width="24"> <title>Reels</title>{" "}
                    <path d="m12.823 1 2.974 5.002h-5.58l-2.65-4.971c.206-.013.419-.022.642-.027L8.55 1Zm2.327 0h.298c3.06 0 4.468.754 5.64 1.887a6.007 6.007 0 0 1 1.596 2.82l.07.295h-4.629L15.15 1Zm-9.667.377L7.95 6.002H1.244a6.01 6.01 0 0 1 3.942-4.53Zm9.735 12.834-4.545-2.624a.909.909 0 0 0-1.356.668l-.008.12v5.248a.91.91 0 0 0 1.255.84l.109-.053 4.545-2.624a.909.909 0 0 0 .1-1.507l-.1-.068-4.545-2.624Zm-14.2-6.209h21.964l.015.36.003.189v6.899c0 3.061-.755 4.469-1.888 5.64-1.151 1.114-2.5 1.856-5.33 1.909l-.334.003H8.551c-3.06 0-4.467-.755-5.64-1.889-1.114-1.15-1.854-2.498-1.908-5.33L1 15.45V8.551l.003-.189Z" fill-rule="evenodd" ></path>
                  </svg>
                </div>
              ) : (
                <img
                  className="object-cover border h-[150px] w-[170px] xs:h-[350px] xs:w-[350px] relative"
                  src={`${url}/images/${e.images[0]}`}
                />
              )}
              {e.images.length != 1 && (
                <svg
                  aria-label="Кольцевая галерея"
                  className="x1lliihq x1n2onr6 x1hfr7tm xq3z1fi absolute top-3 left-3"
                  fill="currentColor"
                  height="24"
                  role="img"
                  viewBox="0 0 48 48"
                  width="24"
                >
                  <title>Кольцевая галерея</title>
                  <path d="M34.8 29.7V11c0-2.9-2.3-5.2-5.2-5.2H11c-2.9 0-5.2 2.3-5.2 5.2v18.7c0 2.9 2.3 5.2 5.2 5.2h18.7c2.8-.1 5.1-2.4 5.1-5.2zM39.2 15v16.1c0 4.5-3.7 8.2-8.2 8.2H14.9c-.6 0-.9.7-.5 1.1 1 1.1 2.4 1.8 4.1 1.8h13.4c5.7 0 10.3-4.6 10.3-10.3V18.5c0-1.6-.7-3.1-1.8-4.1-.5-.4-1.2 0-1.2.6z"></path>
                </svg>
              )}
            </div>
            );
          })}
        </div>

        <Post sound={sound} setSound={setSound} like={like} setLike={setLike} commentValue={commentValue} setCommentValue={setCommentValue} index={index} setIndex={setIndex} comments={comments} setComments={setComments} modal={modal} setModal={setModal} post={post} setPost={setPost} data={data} setData={data} users={users} setUsers={setUsers} likeCount={likeCount} setLikeCount={setLikeCount} />

        {shareModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-gray-200 rounded-lg shadow-lg relative px-4 py-2 text-black h-[55vh] w-[80vh]">
              <button
                onClick={() => setShareModal(false)}
                className="absolute block top-0 right-4 text-2xl font-semibold"> &times;
              </button>

              <p className="text-[20px] font-semibold text-center">Share</p>
              <hr className="mt-[5px] border-gray-400" />
              <p className="mt-[5px] text-[20px] font-semibold">Suggesstions</p>
              <div>
                <span>Send to:</span>
              </div>
              <div className="mt-[10px] h-[31.5vh] overflow-y-scroll overflow-auto no-scrollbar">
                {users.map((e: any) => {
                  return (
                    <div className="flex items-center mt-[15px] justify-between text-[15px]">
                      <div className="flex items-center gap-2">
                        <img
                          className="w-[70px] h-[70px] rounded-full"
                          src={e.avatar ? `${url}/images/${e.avatar}` : "https://avatars.mds.yandex.net/i?id=9f49556a787aface1e0687b3bc1a381db206b3df-10105725-images-thumbs&n=13"} alt="" />
                        <p>
                          {e.userName} <br /> {e.fullName}{" "}
                        </p>
                      </div>
                      <input type="checkbox" className="w-[25px] h-[25px] border border-none" />
                    </div>
                  );
                })}
              </div>
              <Button onClick={() => setShareModal(false)} className="bg-blue-500 text-white hover:bg-blue-700 w-[100%] mt-1">
                Send
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}