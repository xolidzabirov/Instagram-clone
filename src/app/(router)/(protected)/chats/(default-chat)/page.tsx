"use client";
import { getToken } from "@/shared/utils/token";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../../shared/ui/dialog";
import { useEffect, useState } from "react";
import axios from "axios";

export default function PageDefaultChat() {
  let idUser = getToken().sid;
  let token = localStorage.getItem("access_token");
  let [search, setSearch] = useState("");
  let [subscriptions, setsubscriptions] = useState([]);
  let [searchUsers, setsearchUsers] = useState([]);
  async function getSubscribers() {
    try {
      let { data } = await axios.get(
        `https://instagram-api.softclub.tj/FollowingRelationShip/get-subscriptions?UserId=${idUser}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setsubscriptions(data.data);
    } catch (error) {
      console.error(error);
    }
  }
  
  useEffect(() => {
    getSubscribers();
    
  }, []);
  
  useEffect(() => {
    if (search.trim() !== "") {
      getUsers(search);
    }
  }, [search]);

  console.log(searchUsers);


  async function getUsers(search:any) {
    try {
      let { data } = await axios.get(
        `https://instagram-api.softclub.tj/User/get-users?UserName=${search}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setsearchUsers(data.data)
    } catch (error) {
      console.error(error);
    }
  }

  async function createChats(id:any) {
    try {
      await axios.post(`https://instagram-api.softclub.tj/Chat/create-chat?receiverUserId=${id}`,{},{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      getChats()
    } catch (error) {
      console.error(error)
    }
  }
  
  async function getChats() {
    try {
       await axios.get(
        `https://instagram-api.softclub.tj/Chat/get-chats`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getChats()
  }, []);


  return (
    <>
      <div className="flex flex-col justify-center items-center w-[390px] lg:w-[720px] m-auto">
        <svg
          aria-label=""
          className="x1lliihq x1n2onr6 x5n08af"
          fill="currentColor"
          height="96"
          role="img"
          viewBox="0 0 96 96"
          width="96"
        >
          <title></title>
          <path d="M48 0C21.532 0 0 21.533 0 48s21.532 48 48 48 48-21.532 48-48S74.468 0 48 0Zm0 94C22.636 94 2 73.364 2 48S22.636 2 48 2s46 20.636 46 46-20.636 46-46 46Zm12.227-53.284-7.257 5.507c-.49.37-1.166.375-1.661.005l-5.373-4.031a3.453 3.453 0 0 0-4.989.921l-6.756 10.718c-.653 1.027.615 2.189 1.582 1.453l7.257-5.507a1.382 1.382 0 0 1 1.661-.005l5.373 4.031a3.453 3.453 0 0 0 4.989-.92l6.756-10.719c.653-1.027-.615-2.189-1.582-1.453ZM48 25c-12.958 0-23 9.492-23 22.31 0 6.706 2.749 12.5 7.224 16.503.375.338.602.806.62 1.31l.125 4.091a1.845 1.845 0 0 0 2.582 1.629l4.563-2.013a1.844 1.844 0 0 1 1.227-.093c2.096.579 4.331.884 6.659.884 12.958 0 23-9.491 23-22.31S60.958 25 48 25Zm0 42.621c-2.114 0-4.175-.273-6.133-.813a3.834 3.834 0 0 0-2.56.192l-4.346 1.917-.118-3.867a3.833 3.833 0 0 0-1.286-2.727C29.33 58.54 27 53.209 27 47.31 27 35.73 36.028 27 48 27s21 8.73 21 20.31-9.028 20.31-21 20.31Z"></path>
        </svg>
        <h1 className="text-[20px]">Your messages</h1>
        <p className="text-[grey]">Send a massege to start a chat .</p>
        <Dialog>
          <DialogTrigger>
            <div
              className="x1i10hfl xjqpnuy xa49m3k xqeqjp1 x2hbi6w x972fbf xcfux6l x1qhh985 xm0m39n xdl72j9 x2lah0s xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x2lwn1j xeuugli xexx8yu x18d9i69 x1hl2dhg xggy1nq x1ja2u2z x1t137rt x1q0g3np x1lku1pv x1a2a7pz x6s0dn4 xjyslct x1lq5wgf xgqcy7u x30kzoy x9jhf4c x1ejq31n xd10rxx x1sy0etr x17r0tee x9f619 x9bdzbf x1ypdohk x78zum5 x1f6kntn xwhw2v2 x10w6t97 xl56j7k x17ydfre x1swvt13 x1pi30zi x1n2onr6 x2b8uid xlyipyv x87ps6o x14atkfc xcdnw81 x1i0vuye x1tu34mt xzloghq mt-[5px] bg-[#6666ff] p-[5px] rounded-md text-[white]"
              role="button"
            >
              Send message
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New message</DialogTitle>
              <DialogDescription>
                <hr className="mt-[20px]" />
                <div className="flex items-center gap-[10px]">
                  <h1 className="text-[20px] mt-[5px] text-[black]">To :</h1>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    className="mt-[10px] w-[300px] h-[40px] border-none outline-none text-[18px]"
                    placeholder="Search..."
                  />
                </div>
                <hr className="mt-[10px]" />
                <div className="overflow-y-scroll h-[400px]">
                  {search && (
                    <div>
                      {searchUsers.map((e) => {
                        return (
                          <div onClick={()=>createChats(e.id)} className="w-[100%] flex gap-[10px] items-center justify-between mt-[40px] cursor-pointer">
                            <div className="flex gap-[10px]">
                              <div>
                                <img
                                  src={`https://instagram-api.softclub.tj/images/${e.avatar}`}
                                  alt={e.userName}
                                  className="w-[50px] h-[50px] object-cover rounded-full"
                                />
                              </div>
                              <div>
                                <h1 className="text-[17px]">{e.userName}</h1>
                                <h1>{e.fullName}</h1>
                              </div>
                            </div>
                            <div></div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {subscriptions.map((e) => {
                    return <div></div>;
                  })}
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
