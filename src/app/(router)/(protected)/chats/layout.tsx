"use client";

import axios from "axios";
import { Divide } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../../shared/ui/popover";
import { useDispatch, useSelector } from "react-redux";
import { getChats } from "@/entities/chats/api/chats";

export default function LayoutChats({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let token = localStorage.getItem("access_token");
  let [profile, setProfile] = useState([]);
  let data = useSelector((state: any) => state.chats.data);

  let dispatch = useDispatch();
  useEffect(() => {
    getMyProfile();
    dispatch(getChats());
  }, [dispatch]);

  async function getMyProfile() {
    try {
      let { data } = await axios.get(
        "https://instagram-api.softclub.tj/UserProfile/get-my-profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setProfile(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  console.log(data);

  function goToLOcalStorige(id: any) {
    localStorage.setItem("userID", id);
  }

  let [isOpen, setIsopen] = useState(false);
  function toggleDrowel() {
    setIsopen(!isOpen);
  }

  return (
    <>
      <div className="max-w-[1200px] mx-auto">
        <div
          className={`fixed top-[0px] left-[3px]  transform -translate-x-1/2 shadow-2xl rounded-lg w-[380px] h-[700px] bg-white text-black p-5 border transition-transform duration-1000 ease-in-out ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } sm:w-[300px] sm:h-[300px] md:w-[320px] md:h-[320px]`}
        >
          <div className="w-[350px]  border-gray-300 h-screen ">
            <div className=" p-[15px] flex w-[100%] items-center justify-between ">
              <h1 className="flex items-center gap-[10px]">
                {profile.userName}
                <span>
                  <svg
                    aria-label="Down chevron icon"
                    className="x1lliihq x1n2onr6 x5n08af"
                    fill="currentColor"
                    height="12"
                    role="img"
                    viewBox="0 0 24 24"
                    width="12"
                  >
                    <title>Down chevron icon</title>
                    <path d="M12 17.502a1 1 0 0 1-.707-.293l-9-9.004a1 1 0 0 1 1.414-1.414L12 15.087l8.293-8.296a1 1 0 0 1 1.414 1.414l-9 9.004a1 1 0 0 1-.707.293Z"></path>
                  </svg>
                </span>
              </h1>
              <svg
                aria-label="New message"
                className="x1lliihq x1n2onr6 x5n08af"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>New message</title>
                <path
                  d="M12.202 3.203H5.25a3 3 0 0 0-3 3V18.75a3 3 0 0 0 3 3h12.547a3 3 0 0 0 3-3v-6.952"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
                <path
                  d="M10.002 17.226H6.774v-3.228L18.607 2.165a1.417 1.417 0 0 1 2.004 0l1.224 1.225a1.417 1.417 0 0 1 0 2.004Z"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
                <line
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  x1="16.848"
                  x2="20.076"
                  y1="3.924"
                  y2="7.153"
                ></line>
              </svg>
            </div>
            <div className="w-full overflow-x-auto ">
              <div className="flex justify-start space-x-4 p-2">
                {data.map((e, index) => (
                  <div key={index} className="flex-shrink-0 text-center">
                    <div>
                      <Image
                        src={`https://instagram-api.softclub.tj/images/${
                          profile.userName == e.sendUserName
                            ? e.receiveUserImage
                            : e.sendUserImage
                        }`}
                        alt="Тасвир"
                        width={80}
                        height={80}
                        className="w-[80px] h-[80px] rounded-full object-cover"
                      />
                    </div>
                    <h1 className="mt-2 text-sm">
                      {profile.userName == e.sendUserName
                        ? e.receiveUserName
                        : e.sendUserName}
                    </h1>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between p-[10px]">
                <h1 className="text-[20px] font-bold">Messages</h1>
                <h1 className="text-[grey]">Requests</h1>
              </div>
              <div>
                <div className="mt-[10px] h-[400px] overflow-y-auto ">
                  {data.map((e) => {
                    return (
                      <Link href={`/chats/${e.chatId}`}>
                        <div
                          onClick={() =>
                            goToLOcalStorige(
                              profile.userName == e.sendUserName
                                ? e.receiveUserId
                                : e
                            )
                          }
                          className="flex gap-[10px] items-center mt-[10px] justify-between  cursor-pointer"
                        >
                          <div className="flex items-center gap-[10px]">
                            <div>
                              <Image
                                src={`https://instagram-api.softclub.tj/images/${
                                  profile.userName == e.sendUserName
                                    ? e.receiveUserImage
                                    : e.sendUserImage
                                }`}
                                alt="Тасвир"
                                width={70}
                                height={70}
                                className="w-[70px] h-[70px] rounded-full object-cover"
                              />
                            </div>
                            <div>
                              <h1 className="font-[600]">
                                {" "}
                                <h1 className="mt-2 text-sm">
                                  {profile.userName == e.sendUserName
                                    ? e.receiveUserName
                                    : e.sendUserName}
                                </h1>
                              </h1>
                              <h1 className="mt-[2px]">
                                {profile.userName == e.sendUserName
                                  ? e.receiveUserName
                                  : e.sendUserName}{" "}
                                sent an attechment
                              </h1>
                            </div>
                          </div>
                          <Popover>
                            <PopoverTrigger asChild>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-ellipsis-vertical"
                              >
                                <circle cx="12" cy="12" r="1" />
                                <circle cx="12" cy="5" r="1" />
                                <circle cx="12" cy="19" r="1" />
                              </svg>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 h-[90px]">
                              <h1
                                onClick={() => dispatch(DeleteChats(e.chatId))}
                                className="text-[17px] text-[red] cursor-pointer"
                              >
                                Delete Chat
                              </h1>
                              <hr className="mt-[5px]" />
                              <h1 className="text-[17px] text-[green] cursor-pointer">
                                Send massage
                              </h1>
                            </PopoverContent>
                          </Popover>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex max-h-screen ">
          <button
            onClick={toggleDrowel}
            className="block lg:hidden absolute top-0 left-[40px]"
          >
            <svg
              aria-label="Back"
              className="x1lliihq x1n2onr6 x5n08af"
              fill="currentColor"
              height="24"
              role="img"
              viewBox="0 0 24 24"
              width="24"
            >
              <title>Back</title>
              <line
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                x1="2.909"
                x2="22.001"
                y1="12.004"
                y2="12.004"
              ></line>
              <polyline
                fill="none"
                points="9.276 4.726 2.001 12.004 9.276 19.274"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></polyline>
            </svg>
          </button>
          <div className="w-[370px] border-r border-gray-300 h-screen hidden lg:block">
            <div className=" p-[15px] flex w-[100%] items-center justify-between ">
              <h1 className="flex items-center gap-[10px]">
                {profile.userName}
                <span>
                  <svg
                    aria-label="Down chevron icon"
                    className="x1lliihq x1n2onr6 x5n08af"
                    fill="currentColor"
                    height="12"
                    role="img"
                    viewBox="0 0 24 24"
                    width="12"
                  >
                    <title>Down chevron icon</title>
                    <path d="M12 17.502a1 1 0 0 1-.707-.293l-9-9.004a1 1 0 0 1 1.414-1.414L12 15.087l8.293-8.296a1 1 0 0 1 1.414 1.414l-9 9.004a1 1 0 0 1-.707.293Z"></path>
                  </svg>
                </span>
              </h1>
              <svg
                aria-label="New message"
                className="x1lliihq x1n2onr6 x5n08af"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>New message</title>
                <path
                  d="M12.202 3.203H5.25a3 3 0 0 0-3 3V18.75a3 3 0 0 0 3 3h12.547a3 3 0 0 0 3-3v-6.952"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
                <path
                  d="M10.002 17.226H6.774v-3.228L18.607 2.165a1.417 1.417 0 0 1 2.004 0l1.224 1.225a1.417 1.417 0 0 1 0 2.004Z"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
                <line
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  x1="16.848"
                  x2="20.076"
                  y1="3.924"
                  y2="7.153"
                ></line>
              </svg>
            </div>

            <div className="w-full overflow-x-auto ">
              <div className="flex justify-start space-x-4 p-2">
                {data.map((e, index) => (
                  <div key={index} className="flex-shrink-0 text-center">
                    <div>
                      <Image
                        src={`https://instagram-api.softclub.tj/images/${
                          profile.userName == e.sendUserName
                            ? e.receiveUserImage
                            : e.sendUserImage
                        }`}
                        alt="Тасвир"
                        width={80}
                        height={80}
                        className="w-[80px] h-[80px] rounded-full object-cover"
                      />
                    </div>
                    <h1 className="mt-2 text-sm">
                      {profile.userName == e.sendUserName
                        ? e.receiveUserName
                        : e.sendUserName}
                    </h1>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between p-[10px]">
                <h1 className="text-[20px] font-bold">Messages</h1>
                <h1 className="text-[grey]">Requests</h1>
              </div>
              <div>
                <div className="mt-[10px] h-[400px] overflow-y-auto ">
                  {data.map((e) => {
                    return (
                      <Link href={`/chats/${e.chatId}`}>
                        <div
                          onClick={() =>
                            goToLOcalStorige(
                              profile.userName == e.sendUserName
                                ? e.receiveUserId
                                : e
                            )
                          }
                          className="flex gap-[10px] items-center mt-[10px] justify-between  cursor-pointer"
                        >
                          <div className="flex items-center gap-[10px]">
                            <div>
                              <Image
                                src={`https://instagram-api.softclub.tj/images/${
                                  profile.userName == e.sendUserName
                                    ? e.receiveUserImage
                                    : e.sendUserImage
                                }`}
                                alt="Тасвир"
                                width={70}
                                height={70}
                                className="w-[70px] h-[70px] rounded-full object-cover"
                              />
                            </div>
                            <div>
                              <h1 className="font-[600]">
                                {" "}
                                <h1 className="mt-2 text-sm">
                                  {profile.userName == e.sendUserName
                                    ? e.receiveUserName
                                    : e.sendUserName}
                                </h1>
                              </h1>
                              <h1 className="mt-[2px]">
                                {profile.userName == e.sendUserName
                                  ? e.receiveUserName
                                  : e.sendUserName}{" "}
                                sent an attechment
                              </h1>
                            </div>
                          </div>
                          <Popover>
                            <PopoverTrigger asChild>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-ellipsis-vertical"
                              >
                                <circle cx="12" cy="12" r="1" />
                                <circle cx="12" cy="5" r="1" />
                                <circle cx="12" cy="19" r="1" />
                              </svg>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 h-[110px]">
                              <h1
                                onClick={() => deleteChat(e.chatId)}
                                className="text-[20px] text-[red] cursor-pointer flex items-center justify-between"
                              >
                                <span>Delete Chat</span>
                                <span>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-trash"
                                  >
                                    <path d="M3 6h18" />
                                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                  </svg>
                                </span>
                              </h1>
                              <hr className="mt-[5px]" />
                              <Link href={`/chats/${e.chatId}`}>
                                <h1 className="text-[20px] text-[blue] cursor-pointer flex justify-between mt-[10px]">
                                  <span>Send Messages</span>
                                  <span>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      stroke-width="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="lucide lucide-send"
                                    >
                                      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                                      <path d="m21.854 2.147-10.94 10.939" />
                                    </svg>
                                  </span>
                                </h1>
                              </Link>
                            </PopoverContent>
                          </Popover>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
