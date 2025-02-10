"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../shared/ui/dialog";
const Reel = ({ elem, videoRef }) => {
  const [mute, setMute] = useState<boolean>(true);
  const [like, setLike] = useState<boolean>(false);
  const [save, setSave] = useState<boolean>(false);
  return (
    <div className="h-screen flex p-[10px] gap-[20px] items-end justify-center snap-start w-[400px]">
      <div className="left relative flex rounded-[10px] flex-wrap shadow-[0px_0px_20px_lightgrey] items-center h-full w-[400px] object-cover=">
        <video
          src={`https://instagram-api.softclub.tj/images/${elem.images}`}
          autoPlay
          muted={mute}
          ref={videoRef}
          loop
          playsInline
          className="h-[100%] rounded-[5px] w-[100%]"
        />
        <button
          onClick={() => setMute(!mute)}
          className="hover:cursor-pointer bg-[#808080a0] p-[10px] rounded-[150px] absolute right-[20px] z-[2] top-[20px]"
        >
          <svg
            aria-label="Аудио воспроизводится"
            className="text-white"
            fill="currentColor"
            height="16"
            role="img"
            viewBox={`${mute ? "0 0 48 48" : "0 0 24 24"}`}
            width="16"
          >
            <path
              d={`${
                mute
                  ? "M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z"
                  : "M16.636 7.028a1.5 1.5 0 10-2.395 1.807 5.365 5.365 0 011.103 3.17 5.378 5.378 0 01-1.105 3.176 1.5 1.5 0 102.395 1.806 8.396 8.396 0 001.71-4.981 8.39 8.39 0 00-1.708-4.978zm3.73-2.332A1.5 1.5 0 1018.04 6.59 8.823 8.823 0 0120 12.007a8.798 8.798 0 01-1.96 5.415 1.5 1.5 0 002.326 1.894 11.672 11.672 0 002.635-7.31 11.682 11.682 0 00-2.635-7.31zm-8.963-3.613a1.001 1.001 0 00-1.082.187L5.265 6H2a1 1 0 00-1 1v10.003a1 1 0 001 1h3.265l5.01 4.682.02.021a1 1 0 001.704-.814L12.005 2a1 1 0 00-.602-.917z"
              }`}
            ></path>
          </svg>
        </button>
      </div>
      <div className="right">
        <div className="hover:text-[grey] my-[12px] flex flex-wrap justify-center hover:cursor-pointer">
          <svg
            onClick={() => setLike(!like)}
            className="hover:cursor-pointer"
            style={{ color: like ? "red" : "" }}
            fill="currentColor"
            height="30"
            role="img"
            viewBox={`${like ? "0 0 48 48" : "0 0 24 24"}`}
            width="30"
          >
            <path
              d={`${
                like
                  ? "M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z"
                  : "M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"
              }`}
            ></path>
          </svg>
          <p className="w-[100%] text-center">{elem.postLikeCount}</p>
        </div>
        <div className="hover:text-[grey] relative my-[12px] flex flex-wrap justify-center hover:cursor-pointer">
          <div>
            <Dialog>
              <DialogTrigger asChild>
                <svg
                  aria-label="Комментировать"
                  className="x1lliihq x1n2onr6 xyb1xck"
                  fill="currentColor"
                  height="26"
                  role="img"
                  viewBox="0 0 24 24"
                  width="26"
                >
                  <path
                    d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"
                    fill="none"
                    stroke="currentColor"
                    stroke-linejoin="round"
                    stroke-width="2"
                  ></path>
                </svg>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[400px] sm:max-h-[450px] mt-[50px] ml-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-center">Comments</DialogTitle>
                </DialogHeader>
                <div className="flex max-h-[250px] flex-wrap overflow-y-scroll"></div>
                <DialogFooter>
                  <div className="flex justify-between w-[100%] bg-[#d1d1d19c] p-[5px] rounded-[150px] border-[1px] border-[grey]">
                    <img src="" alt="" />
                    <input
                      className="bg-[#ffffff00] outline-none w-[80%]"
                      type=""
                      placeholder="Add comment..."
                    />
                    <svg
                      aria-label="Поделиться"
                      className="bg-[blue] hover:cursor-pointer text-white p-[7px] rounded-[150px]"
                      fill="currentColor"
                      height="35"
                      role="img"
                      viewBox="0 0 24 24"
                      width="35"
                    >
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
                        strokeLinejoin="round"
                        stroke-width="2"
                      ></polygon>
                    </svg>
                  </div>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <p className="w-[100%] text-center">{elem.commentCount}</p>
          </div>
        </div>
        <div className="hover:text-[grey] relative my-[18px] flex flex-wrap justify-center hover:cursor-pointer">
          <svg
            aria-label="Поделиться"
            className="x1lliihq x1n2onr6 xyb1xck"
            fill="currentColor"
            height="28"
            role="img"
            viewBox="0 0 24 24"
            width="28"
          >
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
              strokeLinejoin="round"
              stroke-width="2"
            ></polygon>
          </svg>
        </div>
        <div className="hover:text-[grey] my-[25px] flex flex-wrap justify-center hover:cursor-pointer">
          <svg
            onClick={() => setSave(!save)}
            aria-label="Сохранить"
            className="x1lliihq x1n2onr6 x5n08af"
            fill="currentColor"
            height="28"
            role="img"
            viewBox="0 0 24 24"
            width="28"
          >
            {save ? (
              <path d="M20 22a.999.999 0 0 1-.687-.273L12 14.815l-7.313 6.912A1 1 0 0 1 3 21V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1Z"></path>
            ) : (
              <polygon
                fill="none"
                points="20 21 12 13.44 4 21 4 3 20 3 20 21"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></polygon>
            )}
          </svg>
        </div>
        <div className="hover:text-[grey] my-[25px] flex flex-wrap justify-center hover:cursor-pointer">
          <svg
            aria-label="More"
            className="x1lliihq x1n2onr6 xyb1xck"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>More</title>
            <circle cx="12" cy="12" r="1.5"></circle>
            <circle cx="6" cy="12" r="1.5"></circle>
            <circle cx="18" cy="12" r="1.5"></circle>
          </svg>
        </div>
        <div className="hover:text-[grey] my-[25px] flex flex-wrap justify-center hover:cursor-pointer">
          <img src={``} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Reel;
