"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../shared/ui/dialog";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

const Dialog_Send: React.FC<any> = ({ elem }) => {
  const [token, setToken] = useState(null);
  const isFetching = useRef<boolean>(false);
  const [chats, setChats] = useState<object>([]);
  useEffect(() => {
    setToken(localStorage.getItem("access_token"));
  }, []);
  async function getChats() {
    if (isFetching.current == true) return;
    else {
      isFetching.current = true;
      console.log(isFetching.current);
      try {
        const { data } = await axios.get(
          "https://instagram-api.softclub.tj/Chat/get-chats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(data);
        setChats(data.data);
      } catch (error) {
        console.error(error);
      }
    }
  }
  const [click, setClick] = useState<boolean>(true);
  const [message, setMes] = useState<string>("");
  const [idx, setIdx] = useState<null | number>(null);
  function Send(id: number) {
    setClick(!click);
    if (!click) {
      setIdx(null);
    } else {
      setIdx(id);
    }
  }
  async function sendVideo() {
    const formData = new FormData();
    formData.append("ChatId", idx);
    formData.append("MessageText", message);
    formData.append("File", elem);
    try {
      await axios.put(
        "https://instagram-api.softclub.tj/Chat/send-message",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div
      className={`hover:text-[grey] relative my-[18px] flex flex-wrap justify-center hover:cursor-pointer`}
    >
      <Dialog>
        <DialogTrigger>
          <svg
            onClick={getChats}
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
        </DialogTrigger>
        <DialogContent className="sm:max-w-[550px] sm:max-h-[500px] mt-[50px] ml-[-50px]">
          <DialogHeader>
            <DialogTitle className="text-center font-medium pb-[15px] border-b-[1px]">
              Поделиться
            </DialogTitle>
          </DialogHeader>
          <div className="flex gap-[10px] items-center bg-[#d3d3d386] p-[8px] rounded">
            <svg
              aria-label="Поиск"
              className="x1lliihq x1n2onr6 x1roi4f4"
              fill="currentColor"
              height="16"
              role="img"
              viewBox="0 0 24 24"
              width="16"
            >
              <path
                d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z"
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
                x1="16.511"
                x2="22"
                y1="16.511"
                y2="22"
              ></line>
            </svg>
            <input
              className="bg-[#d3d3d300] w-[100%] p-[2px]"
              type="search"
              placeholder="Поиск"
            />
          </div>
          <div className="flex max-h-[600px] flex-wrap gap-[40px] overflow-y-scroll">
            {chats.map((el: any) => (
              <div
                onClick={() => Send(el.chatId)}
                key={el.chatId}
                className="flex justify-center hover:cursor-pointer relative items-start flex-wrap"
              >
                <img
                  src={`https://instagram-api.softclub.tj/images/${el.receiveUserImage}`}
                  className="h-[80px] w-[80px] rounded-[150px]"
                  alt=""
                />
                <p className="w-[100%] text-center">{el.receiveUserName}</p>
                <div
                  className={`bg-[#00aaff] ${
                    !click ? "block" : "hidden"
                  } absolute bottom-[30px] right-[50px] p-[4px] text-white rounded-[150px]`}
                >
                  <svg
                    aria-label="Значок галочки с заливкой"
                    className=""
                    fill="currentColor"
                    height="8"
                    role="img"
                    viewBox="0 0 24 24"
                    width="8"
                  >
                    <polyline
                      fill="none"
                      points="21.648 5.352 9.002 17.998 2.358 11.358"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="3"
                    ></polyline>
                  </svg>
                </div>
              </div>
            ))}
          </div>
          <DialogFooter className="border-t-[1px] py-[5px]">
            {!click ? (
              <div className="w-[100%]">
                <input
                  value={message}
                  onChange={(e) => setMes(e.target.value)}
                  type="text"
                  className="w-[100%] outline-none my-[8px]"
                  placeholder="Send message"
                />
                <DialogTrigger className="w-[100%]">
                  <button
                    onClick={sendVideo}
                    className="w-[100%] bg-[#00b3ff] mt-[5px] py-[4px] rounded-md"
                  >
                    Отправить
                  </button>
                </DialogTrigger>
              </div>
            ) : null}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dialog_Send;
