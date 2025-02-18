"use client";

import axios from "axios";
import { Divide } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function LayoutChats({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let token = localStorage.getItem("access_token");

  let [data, setData] = useState([]);

  async function getChats() {
    try {
      let { data } = await axios.get(
        `https://instagram-api.softclub.tj/Chat/get-chats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setData(data.data);
    } catch (error) {
      console.error(error);
    }
  }
  console.log(data);

  useEffect(() => {
    getChats();
  }, []);

  let cnt = 0;
  return (
    <>
      <div className="flex max-h-screen">
        <div className="w-[350px] border-r border-gray-300 h-screen  ">
          {data.map((e) => {
            cnt++;
            if (cnt == 1) {
              return (
                <>
                  <div className=" p-[15px] flex w-[100%] items-center justify-between ">
                    <h1 className="flex items-center gap-[10px]">
                      {e.sendUserName}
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
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                      ></path>
                      <path
                        d="M10.002 17.226H6.774v-3.228L18.607 2.165a1.417 1.417 0 0 1 2.004 0l1.224 1.225a1.417 1.417 0 0 1 0 2.004Z"
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                      ></path>
                      <line
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        x1="16.848"
                        x2="20.076"
                        y1="3.924"
                        y2="7.153"
                      ></line>
                    </svg>
                  </div>
                </>
              );
            }
          })}

          <div className="w-full overflow-x-auto ">
            <div className="flex justify-start space-x-4 p-2">
              {data.map((e, index) => (
                <div key={index} className="flex-shrink-0 text-center">
                  <div>
                    <Image
                      src={`https://instagram-api.softclub.tj/images/${e.receiveUserImage}`}
                      alt="Тасвир"
                      width={80}
                      height={80}
                      className="w-[80px] h-[80px] rounded-full object-cover"
                    />
                  </div>
                  <h1 className="mt-2 text-sm">{e.receiveUserName}</h1>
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
                  <div className="mt-[30px]">
                    {data.map((e) => {
                      return (
                        <div>
                          <div>
                            <Image
                              src={`https://instagram-api.softclub.tj/images/${e.receiveUserImage}`}
                              alt="Тасвир"
                              width={80}
                              height={80}
                              className="w-[80px] h-[80px] rounded-full object-cover"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
}
