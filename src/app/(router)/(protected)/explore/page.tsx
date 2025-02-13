"use client";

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

  async function likeFunc() {
    try {
      await axiosRequest.post(`${url}/Post/like-post?postId=${post.postId}`);
    } catch (error) {
      console.error(error);
    }
  }

  function likeCountFunc() {
    if (like) {
      setLike(false);
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
      setLike(true);
    }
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
      let { data } = await axiosRequest.get(
        `${url}/Post/get-posts?PageSize=78`
      );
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
      <div className="m-auto relative z-50">
        <div className="w-[100%] xs:w-[1100px] grid xs:grid-cols-3 grid-cols-3 border-none p-2 m-auto gap-2 bg-gray-400">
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

        {modal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <button
              onClick={() => {
                setModal(false);
                setCommentValue("");
              }}
              className="absolute hidden xs:block top-4 right-4 text-2xl font-semibold" >
              &times;
            </button>

            <button onClick={() => {
              setModal(false);
              setCommentValue("");
            }} className="absolute xs:hidden block top-4 right-4 text-2xl font-semibold">
              &times;
            </button>

            <button
              onClick={() => {
                if (index < data.length - 1) {
                  setIndex(index + 1);
                  setPost(data[index]);
                  setLike(data[index].postLike);
                  setLikeCount(data[index].postLikeCount);
                  setComments(data[index].comments);
                }
              }} className="absolute xs:top-80 xs:right-36 top-[250px] right-[10px] p-2 rounded-full bg-white text-black" >
              <ArrowRight className="xs:h-5 xs:w-5 w-3 h-3" />
            </button>

            <div className="bg-white rounded-lg shadow-lg relative w-[60vh] xs:w-[160vh] h-[85vh] xs:h-[95vh] block xs:flex items-start">
              {data[index].images.length == 1 ? (
                <div className=" h-[85vh] xs:h-[95vh] text-center w-[100%] xs:w-[50%] bg-black flex items-center overflow-hidden justify-center">
                  {getMediaType(data[index].images[0]) === "video" && (
                    <div>
                      <video
                        ref={videoRef}
                        muted={!sound}
                        loop
                        onClick={togglePlayPause}
                        autoPlay
                        className="h-[95vh] w-[100%]"
                        src={`${url}/images/${data[index].images[0]}`}
                      ></video>
                      {sound ? (
                        <svg
                          onClick={() => setSound(false)}
                          aria-label="Аудио воспроизводится"
                          className="x1lliihq x1n2onr6 x9bdzbf absolute left-[490px] top-[590px] cursor-pointer"
                          fill="currentColor"
                          height="12"
                          role="img"
                          viewBox="0 0 24 24"
                          width="12"
                        >
                          <title>Аудио воспроизводится</title>
                          <path d="M16.636 7.028a1.5 1.5 0 1 0-2.395 1.807 5.365 5.365 0 0 1 1.103 3.17 5.378 5.378 0 0 1-1.105 3.176 1.5 1.5 0 1 0 2.395 1.806 8.396 8.396 0 0 0 1.71-4.981 8.39 8.39 0 0 0-1.708-4.978Zm3.73-2.332A1.5 1.5 0 1 0 18.04 6.59 8.823 8.823 0 0 1 20 12.007a8.798 8.798 0 0 1-1.96 5.415 1.5 1.5 0 0 0 2.326 1.894 11.672 11.672 0 0 0 2.635-7.31 11.682 11.682 0 0 0-2.635-7.31Zm-8.963-3.613a1.001 1.001 0 0 0-1.082.187L5.265 6H2a1 1 0 0 0-1 1v10.003a1 1 0 0 0 1 1h3.265l5.01 4.682.02.021a1 1 0 0 0 1.704-.814L12.005 2a1 1 0 0 0-.602-.917Z"></path>
                        </svg>
                      ) : (
                        <svg
                          onClick={() => setSound(true)}
                          aria-label="Звук выключен"
                          className="x1lliihq x1n2onr6 x9bdzbf absolute left-[490px] top-[590px] cursor-pointer"
                          fill="currentColor"
                          height="12"
                          role="img"
                          viewBox="0 0 48 48"
                          width="12"
                        >
                          <title>Звук выключен</title>
                          <path
                            clip-rule="evenodd"
                            d="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z"
                            fill-rule="evenodd"
                          ></path>
                        </svg>
                      )}
                    </div>
                  )}
                  {getMediaType(data[index].images[0]) === "image" && (
                    <img
                      className=""
                      src={`${url}/images/${data[index].images[0]}`}
                    />
                  )}
                </div>
              ) : (
                <Carousel className="h-[95vh] text-center w-[50%] bg-black overflow-hidden">
                  <CarouselPrevious />
                  <CarouselContent>
                    {data[index].images.map((e: any) => {
                      return (
                        <CarouselItem className="h-[95vh] text-center w-[50%] bg-black flex items-center justify-center">
                          {getMediaType(data[index].images[0]) === "video" && (
                            <div>
                              <video
                                ref={videoRef}
                                muted={!sound}
                                loop
                                onClick={togglePlayPause}
                                autoPlay
                                className="h-[95vh] w-[100%]"
                                src={`${url}/images/${post.images[0]}`}
                              ></video>
                              {sound ? (
                                <svg
                                  onClick={() => setSound(false)}
                                  aria-label="Аудио воспроизводится"
                                  className="x1lliihq x1n2onr6 x9bdzbf absolute left-[490px] top-[590px] cursor-pointer"
                                  fill="currentColor"
                                  height="12"
                                  role="img"
                                  viewBox="0 0 24 24"
                                  width="12"
                                >
                                  <title>Аудио воспроизводится</title>
                                  <path d="M16.636 7.028a1.5 1.5 0 1 0-2.395 1.807 5.365 5.365 0 0 1 1.103 3.17 5.378 5.378 0 0 1-1.105 3.176 1.5 1.5 0 1 0 2.395 1.806 8.396 8.396 0 0 0 1.71-4.981 8.39 8.39 0 0 0-1.708-4.978Zm3.73-2.332A1.5 1.5 0 1 0 18.04 6.59 8.823 8.823 0 0 1 20 12.007a8.798 8.798 0 0 1-1.96 5.415 1.5 1.5 0 0 0 2.326 1.894 11.672 11.672 0 0 0 2.635-7.31 11.682 11.682 0 0 0-2.635-7.31Zm-8.963-3.613a1.001 1.001 0 0 0-1.082.187L5.265 6H2a1 1 0 0 0-1 1v10.003a1 1 0 0 0 1 1h3.265l5.01 4.682.02.021a1 1 0 0 0 1.704-.814L12.005 2a1 1 0 0 0-.602-.917Z"></path>
                                </svg>
                              ) : (
                                <svg
                                  onClick={() => setSound(true)}
                                  aria-label="Звук выключен"
                                  className="x1lliihq x1n2onr6 x9bdzbf absolute left-[490px] top-[590px] cursor-pointer"
                                  fill="currentColor"
                                  height="12"
                                  role="img"
                                  viewBox="0 0 48 48"
                                  width="12"
                                >
                                  <title>Звук выключен</title>
                                  <path
                                    clip-rule="evenodd"
                                    d="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z"
                                    fill-rule="evenodd"
                                  ></path>
                                </svg>
                              )}
                            </div>
                          )}
                          {getMediaType(data[index].images[0]) === "image" && (
                            <img className="" src={`${url}/images/${e}`} />
                          )}
                        </CarouselItem>
                      );
                    })}
                  </CarouselContent>
                  <CarouselNext />
                </Carousel>
              )}

              <div className="xs:hidden absolute top-2 p-2 flex w-[100%] items-center gap-3">
                <img className=" w-[40px] h-[40px] rounded-full" src={ post.userImage
                      ? `${url}/images/${post.userImage}`
                      : "https://avatars.mds.yandex.net/i?id=9f49556a787aface1e0687b3bc1a381db206b3df-10105725-images-thumbs&n=13"
                  }
                  alt=""
                />
                <p className="text-[15px] font-semibold">{post.userName}</p>
                <button className="text-[15px] p-[3px] rounded-md font-semibold text-blue-600 ml-4">
                  Subscribe
                </button>
              </div>

              <div className="xs:hidden py-2 px-4 flex justify-between h-[200px] bg-black text-white">
                <p>{likeCount} likes</p>
                {like ? (<svg aria-label="Не нравится" className="x1lliihq x1n2onr6 xxk16z8" fill="red" height="16" role="img" viewBox="0 0 48 48" width="16" ><title>Не нравится</title> <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z"></path> </svg>
                ) : (
                  <svg aria-label="Нравится" className="x1lliihq x1n2onr6 xyb1xck" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16" > <title>Нравится</title> <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"></path> </svg>
                )}
                <svg aria-label="Комментировать" className="x1lliihq x1n2onr6 x5n08af cursor-pointer" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16"> <title>Комментировать</title> <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" ></path></svg>
                <svg onClick={() => setShareModal(true)} aria-label="Поделиться публикацией" className="x1lliihq x1n2onr6 x5n08af cursor-pointer" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16" > <title>Поделиться публикацией</title> <line fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" x1="22" x2="9.218" y1="3" y2="10.083" ></line> <polygon fill="none" points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" stroke="currentColor" stroke-linejoin="round" stroke-width="2" ></polygon></svg>
              </div>


              <section className="w-[50%] p-4 hidden xs:block text-black font-normal">
                <div className="flex w-[100%] items-center gap-3">
                  <img
                    className="w-[50px] h-[50px] rounded-full"
                    src={
                      post.userImage
                        ? `${url}/images/${post.userImage}`
                        : "https://avatars.mds.yandex.net/i?id=9f49556a787aface1e0687b3bc1a381db206b3df-10105725-images-thumbs&n=13"
                    }
                    alt=""
                  />
                  <p className="text-[20px] font-semibold">{post.userName}</p>
                  <button className="text-[29ox] font-semibold text-blue-600 ml-4">
                    Subscribe
                  </button>
                </div>
                <hr className="mt-[5px] border-gray-400" />
                <div className="mt-[5px] h-[62vh] overflow-y-auto">
                  {comments.map((e: any) => {
                    return (
                      <div className="flex gap-2 items-center mt-[15px]">
                        <img
                          className="w-[40px] h-[40px] rounded-full"
                          src={
                            e.userImage
                              ? `${url}/images/${e.userImage}`
                              : "https://avatars.mds.yandex.net/i?id=9f49556a787aface1e0687b3bc1a381db206b3df-10105725-images-thumbs&n=13"
                          }
                          alt=""
                        />
                        <p className="text-[20px] font-semibold">
                          {e.userName}
                        </p>
                        <p className="ml-2">{e.comment}</p>
                      </div>
                    );
                  })}
                </div>
                <hr className="mt-[5px] border-gray-400" />

                <div className="mt-[5px] flex justify-between px-4 py-2">
                  <span className="flex gap-4">
                    <span
                      onClick={() => {
                        likeFunc();
                        likeCountFunc();
                      }}
                      className="cursor-pointer"
                    >
                      {like ? (
                        <svg
                          aria-label="Не нравится"
                          className="x1lliihq x1n2onr6 xxk16z8"
                          fill="red"
                          height="24"
                          role="img"
                          viewBox="0 0 48 48"
                          width="24"
                        >
                          <title>Не нравится</title>
                          <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z"></path>
                        </svg>
                      ) : (
                        <svg
                          aria-label="Нравится"
                          className="x1lliihq x1n2onr6 xyb1xck"
                          fill="currentColor"
                          height="26"
                          role="img"
                          viewBox="0 0 24 24"
                          width="26"
                        >
                          <title>Нравится</title>
                          <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"></path>
                        </svg>
                      )}
                    </span>
                    <svg
                      aria-label="Комментировать"
                      className="x1lliihq x1n2onr6 x5n08af cursor-pointer"
                      fill="currentColor"
                      height="26"
                      role="img"
                      viewBox="0 0 24 24"
                      width="26"
                    >
                      <title>Комментировать</title>
                      <path
                        d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"
                        fill="none"
                        stroke="currentColor"
                        stroke-linejoin="round"
                        stroke-width="2"
                      ></path>
                    </svg>
                    <svg
                      onClick={() => setShareModal(true)}
                      aria-label="Поделиться публикацией"
                      className="x1lliihq x1n2onr6 x5n08af cursor-pointer"
                      fill="currentColor"
                      height="26"
                      role="img"
                      viewBox="0 0 24 24"
                      width="26"
                    >
                      <title>Поделиться публикацией</title>
                      <line
                        fill="none"
                        stroke="currentColor"
                        stroke-linejoin="round"
                        stroke-width="2"
                        x1="22"
                        x2="9.218"
                        y1="3"
                        y2="10.083"
                      ></line>
                      <polygon
                        fill="none"
                        points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334"
                        stroke="currentColor"
                        stroke-linejoin="round"
                        stroke-width="2"
                      ></polygon>
                    </svg>
                  </span>
                  <span>
                    <svg
                      aria-label="Сохранить"
                      className="x1lliihq x1n2onr6 x5n08af cursor-pointer"
                      fill="currentColor"
                      height="26"
                      role="img"
                      viewBox="0 0 24 24"
                      width="26"
                    >
                      <title>Сохранить</title>
                      <polygon
                        fill="none"
                        points="20 21 12 13.44 4 21 4 3 20 3 20 21"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                      ></polygon>
                    </svg>
                  </span>
                </div>

                <p className="font-semibold text-[18px] px-4">{`Liked by ${likeCount}`}</p>
                <p className="text-gray-500 text-[13px]  px-4">{`${post.postLikeCount} days ago`}</p>
                <hr className="mt-[5px] border-gray-400" />

                <div className="p-2 flex justify-between items-center">
                  <span>
                    <svg
                      aria-label="Смайлик"
                      className="x1lliihq x1n2onr6 x5n08af"
                      fill="currentColor"
                      height="26"
                      role="img"
                      viewBox="0 0 24 24"
                      width="26"
                    >
                      <title>Смайлик</title>
                      <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z"></path>
                    </svg>
                  </span>
                  <input
                    type="text"
                    className="outline-none bg-white w-[350px]"
                    value={commentValue}
                    onChange={(e) => setCommentValue(e.target.value)}
                    placeholder="Add comment"
                  />
                  <p
                    onClick={addCommentFunc}
                    className={`${commentValue
                      ? "text-blue-600 cursor-pointer"
                      : "text-gray-400"
                      } font-semibold`}
                  >
                    Post comment
                  </p>
                </div>
              </section>
            </div>
            <button
              onClick={() => {
                if (index > 0) {
                  setIndex(index - 1);
                  setPost(data[index]);
                  setLike(data[index].postLike);
                  setLikeCount(data[index].postLikeCount);
                  setComments(data[index].comments);
                }
              }}
              className="absolute xs:top-80 xs:left-32 left-[10px] p-2 rounded-full bg-white text-black"
            >
              {" "}
              <ArrowLeft className="xs:h-5 xs:w-5 w-3 h-3" />{" "}
            </button>
          </div>
        )}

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
                      <div className="flex items-center">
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
              <Button onClick={()=>setShareModal(false)} className="bg-blue-500 text-white hover:bg-blue-700 w-[100%] mt-1">
                Send
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}