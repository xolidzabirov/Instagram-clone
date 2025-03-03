"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../../../shared/ui/popover";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Camera, Delete, Mic, Settings, Volume2 } from "lucide-react";
import { useDispatch } from "react-redux";

const GetChatByID = () => {
  const token = localStorage.getItem("access_token");
  const idUSer = localStorage.getItem("userID");

  const [data, setData] = useState([]);
  const [profileById, setProfileById] = useState([]);

  let [sendmassege, setSendmessage] = useState("");

  const [myProfile, setMyprofile] = useState([]);

  const { id } = useParams();

  async function getMyProfile2() {
    try {
      const { data } = await axios.get(
        "https://instagram-api.softclub.tj/UserProfile/get-my-profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMyprofile(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  const [file, setFile] = useState(null);
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
  };

  async function getChatByID() {
    try {
      const { data } = await axios.get(
        `https://instagram-api.softclub.tj/Chat/get-chat-by-id?chatId=${id}`,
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
  async function getProfileByID() {
    try {
      const { data } = await axios.get(
        `https://instagram-api.softclub.tj/UserProfile/get-user-profile-by-id?id=${idUSer}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setProfileById(data.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getChatByID();
    getProfileByID();
    getMyProfile2();
  }, [id, idUSer, token]);

  const smiles = [
    "😂",
    "😮",
    "😍",
    "😢",
    "👏",
    "🔥",
    "🎉",
    "💯",
    "❤️",
    "🤣",
    "🥰",
    "😘",
    "😭",
    "😊",
  ];
  const smilesSecond = [
    "😀",
    "😃",
    "😄",
    "😁",
    "😆",
    "😅",
    "🤣",
    "😂",
    "🙂",
    "🙃",
    "😉",
    "😊",
    "😇",
    "🥰",
    "😍",
    "🤩",
    "😘",
    "😗",
    "😚",
    "😙",
    "😋",
    "😛",
    "😜",
  ];

  const form = new FormData();

  form.append("ChatId", id);
  form.append("MessageText", sendmassege);
  form.append("File", file);

  console.log(data);

  function sendSmale(e: any) {
    setSendmessage((sendmassege += e));
  }
  const handleSubmit = async (event) => {
    event.preventDefault(); // Бо мақсади пешгирии сабмити автоматии форма

    try {
      // Иттилоотро ба сервер фиристед
      await axios.put(
        `https://instagram-api.softclub.tj/Chat/send-message`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      getChatByID();
      setFile(null);
      setSendmessage("");
    } catch (error) {
      console.error(error);
    }
  };
  let dispatch = useDispatch();
  async function deleteMessage(id) {
    try {
      await axios.delete(
        `https://instagram-api.softclub.tj/Chat/delete-message?massageId=${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      getChatByID();
    } catch (error) {
      console.error(error);
    }
  }
  const [cameraPermission, setCameraPermission] = useState<boolean>(false);
  const [callModal, setCallModal] = useState(false);

  const toggleModal = () => {
    setCallModal(!callModal);
  };

  return (
    <div>
      <div className=" max-w-[390px] lg:max-w-[720px] p-[10px] border-b border-gray-300 flex items-center justify-between">
        <Link href={`/${idUSer}`}>
          <div className="flex gap-[5px] items-center">
            <Image
              src={`https://instagram-api.softclub.tj/images/${profileById.image}`}
              alt=""
              width={50}
              height={0}
              className="w-[50px] h-[50px] rounded-full object-cover bg-[grey]"
            />
            <h1 className="text-[20px] font-bold">{profileById.userName}</h1>
          </div>
        </Link>
        <div className="flex gap-[10px]">
          <svg
            onClick={toggleModal}
            aria-label="Audio call"
            className="x1lliihq x1n2onr6 x5n08af cursor-pointer"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Audio call</title>
            <path d="M18.227 22.912c-4.913 0-9.286-3.627-11.486-5.828C4.486 14.83.731 10.291.921 5.231a3.289 3.289 0 0 1 .908-2.138 17.116 17.116 0 0 1 1.865-1.71 2.307 2.307 0 0 1 3.004.174 13.283 13.283 0 0 1 3.658 5.325 2.551 2.551 0 0 1-.19 1.941l-.455.853a.463.463 0 0 0-.024.387 7.57 7.57 0 0 0 4.077 4.075.455.455 0 0 0 .386-.024l.853-.455a2.548 2.548 0 0 1 1.94-.19 13.278 13.278 0 0 1 5.326 3.658 2.309 2.309 0 0 1 .174 3.003 17.319 17.319 0 0 1-1.71 1.866 3.29 3.29 0 0 1-2.138.91 10.27 10.27 0 0 1-.368.006Zm-13.144-20a.27.27 0 0 0-.167.054A15.121 15.121 0 0 0 3.28 4.47a1.289 1.289 0 0 0-.36.836c-.161 4.301 3.21 8.34 5.235 10.364s6.06 5.403 10.366 5.236a1.284 1.284 0 0 0 .835-.36 15.217 15.217 0 0 0 1.504-1.637.324.324 0 0 0-.047-.41 11.62 11.62 0 0 0-4.457-3.119.545.545 0 0 0-.411.044l-.854.455a2.452 2.452 0 0 1-2.071.116 9.571 9.571 0 0 1-5.189-5.188 2.457 2.457 0 0 1 .115-2.071l.456-.855a.544.544 0 0 0 .043-.41 11.629 11.629 0 0 0-3.118-4.458.36.36 0 0 0-.244-.1Z"></path>
          </svg>
          <svg
            aria-label="Video call"
            onClick={toggleModal}
            className="x1lliihq x1n2onr6 x5n08af cursor-pointer"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Video call</title>
            <rect
              fill="none"
              height="18"
              rx="3"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              width="16.999"
              x="1"
              y="3"
            ></rect>
            <path
              d="m17.999 9.146 2.495-2.256A1.5 1.5 0 0 1 23 8.003v7.994a1.5 1.5 0 0 1-2.506 1.113L18 14.854"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
          </svg>
          <Popover>
            <PopoverTrigger>
              <svg
                aria-label="Conversation information"
                className="x1lliihq x1n2onr6 x5n08af cursor-pointer"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
              >
                <title>Conversation information</title>
                <circle
                  cx="12.001"
                  cy="12.005"
                  fill="none"
                  r="10.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></circle>
                <circle cx="11.819" cy="7.709" r="1.25"></circle>
                <line
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  x1="10.569"
                  x2="13.432"
                  y1="16.777"
                  y2="16.777"
                ></line>
                <polyline
                  fill="none"
                  points="10.569 11.05 12 11.05 12 16.777"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></polyline>
              </svg>
            </PopoverTrigger>
            <PopoverContent>
              <Link href={`/${idUSer}`}>
                <h1 className="text-[blue]">Profile</h1>
              </Link>
              <h1 className="text-[red] mt-[10px]">Block</h1>

              <h1
                onClick={() => dispatch(DeleteChats(id))}
                className="text-[red] mt-[10px] cursor-pointer"
              >
                Delete chats
              </h1>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <div className="w-[370px] lg:w-[720px] h-[500px]  overflow-y-scroll p-[10px]">
        <div className="w-[100%] flex flex-col mt-[20px]">
          <div className="w-[100%] flex flex-col  items-center mt-[20px]">
            <Image
              src={`https://instagram-api.softclub.tj/images/${profileById.image}`}
              alt=""
              width={50}
              height={0}
              className="w-[100px] h-[100px] rounded-full object-cover bg-[grey]"
            />
            <h1 className="text-[20px]">{profileById.userName}</h1>
            <p>{profileById.firstName}</p>
            <button className="bg-[#f0ecec] p-[5px] mt-[10px] rounded-lg ">
              Veiw profile
            </button>
          </div>

          <div className="mt-[50px]">
            <div>
              {data
                .sort((a, b) => a.messageId - b.messageId)
                .map((e, index) => {
                  return (
                    <div
                      key={index}
                      className={`flex flex-col ${
                        myProfile.userName == e.userName
                          ? " items-end"
                          : " items-start"
                      }`}
                    >
                      <Popover>
                        <PopoverTrigger asChild>
                          <h1
                            className={`text-[15px] ${
                              myProfile.userName == e.userName
                                ? "bg-[#3030ff] mt-[10px] p-[10px] w-[200px] rounded-2xl text-[white]"
                                : "bg-[#cccbcb] mt-[10px] p-[10px] w-[200px] rounded-2xl"
                            }`}
                          >
                            {e.messageText}
                          </h1>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 h-[70px]">
                          <hr />
                          <h1
                            onClick={() => deleteMessage(e.messageId)}
                            className="mt-[10px] text-[red] cursor-pointer"
                          >
                            Delete Message
                          </h1>
                        </PopoverContent>
                      </Popover>
                      {e.file && (
                        <Image
                          src={`https://instagram-api.softclub.tj/images/${e.file}`}
                          alt="Тасвир"
                          width={50}
                          height={0}
                          className="w-[200px] h-[200px] object-cover bg-[grey] mt-[10px]"
                        />
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
      <form
        className="flex items-center border rounded-full  px-4 py-3 w-[90%] m-auto bg-white shadow-md"
        onSubmit={handleSubmit}
      >
        <Popover>
          <PopoverTrigger asChild>
            <svg
              aria-label="Choose an emoji"
              className="x1lliihq x1n2onr6 x5n08af dark:text-[black]"
              fill="currentColor"
              height="24"
              role="img"
              viewBox="0 0 24 24"
              width="24"
            >
              <title>Choose an emoji</title>
              <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z"></path>
            </svg>
          </PopoverTrigger>
          <PopoverContent className="w-80 h-[300px]">
            <div className="overflow-y-scroll h-[100%]">
              <h1 className="text-[20px] text-[grey]">Most Popular</h1>
              <div className="flex flex-wrap mt-[10px]">
                {smiles.map((e) => {
                  return (
                    <h1 key={e} onClick={() => sendSmale(e)} className="text-[30px]">
                      {e}
                    </h1>
                  );
                })}
              </div>
              <h1 className="text-[20px] text-[grey] mt-[5px]">
                Smileys & People
              </h1>
              <div className="flex flex-wrap mt-[10px]">
                {smilesSecond.map((e) => {
                  return (
                    <h1 onClick={() => sendSmale(e)} className="text-[30px]">
                      {e}
                    </h1>
                  );
                })}
              </div>
            </div>
          </PopoverContent>
        </Popover>
        <input
          type="text"
          placeholder="Message..."
          value={sendmassege}
          onChange={(e) => setSendmessage(e.target.value)}
          className="flex-1 px-2 outline-none text-gray-700 dark:bg-[white]"
        />
        <div className="flex gap-2">
          <button
          type="submit">
            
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
              className="lucide lucide-send-horizontal dark:text-[black] cursor-pointer"
            >
              <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
              <path d="M6 12h16" />
            </svg>
          </button>
          <svg
            onClick={() => document.getElementById("fileInput").click()}
            aria-label="Add Photo or Video"
            className="x1lliihq x1n2onr6 x5n08af dark:text-[black] cursor-pointer"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Add Photo or Video</title>
            <path
              d="M6.549 5.013A1.557 1.557 0 1 0 8.106 6.57a1.557 1.557 0 0 0-1.557-1.557Z"
              fillRule="evenodd"
            ></path>
            <path
              d="m2 18.605 3.901-3.9a.908.908 0 0 1 1.284 0l2.807 2.806a.908.908 0 0 0 1.283 0l5.534-5.534a.908.908 0 0 1 1.283 0l3.905 3.905"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
            <path
              d="M18.44 2.004A3.56 3.56 0 0 1 22 5.564h0v12.873a3.56 3.56 0 0 1-3.56 3.56H5.568a3.56 3.56 0 0 1-3.56-3.56V5.563a3.56 3.56 0 0 1 3.56-3.56Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
          </svg>
          <svg
            aria-label="Choose a GIF or sticker"
            className="x1lliihq x1n2onr6 x5n08af dark:text-[black] cursor-pointer"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Choose a GIF or sticker</title>
            <path
              d="M13.11 22H7.416A5.417 5.417 0 0 1 2 16.583V7.417A5.417 5.417 0 0 1 7.417 2h9.166A5.417 5.417 0 0 1 22 7.417v5.836a2.083 2.083 0 0 1-.626 1.488l-6.808 6.664A2.083 2.083 0 0 1 13.11 22Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
            <circle cx="8.238" cy="9.943" r="1.335"></circle>
            <circle cx="15.762" cy="9.943" r="1.335"></circle>
            <path
              d="M15.174 15.23a4.887 4.887 0 0 1-6.937-.301"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
            <path
              d="M22 10.833v1.629a1.25 1.25 0 0 1-1.25 1.25h-1.79a5.417 5.417 0 0 0-5.417 5.417v1.62a1.25 1.25 0 0 1-1.25 1.25H9.897"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
          </svg>
          <svg
            aria-label="Like"
            className="x1lliihq x1n2onr6 x5n08af dark:text-[black] cursor-pointer"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Like</title>
            <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"></path>
          </svg>
          <input
            type="file"
            accept="image/*,video/*"
            className="hidden"
            id="fileInput"
            onChange={handleFileChange}
          />
        </div>
      </form>

      {callModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
          <div className="flex flex-col md:flex-row w-full max-w-4xl h-[500px] bg-black text-white">
            <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
              <div className="flex flex-col items-center justify-center space-y-4 max-w-md text-center">
                <h2 className="text-xl font-medium">
                  Allow Instagram to use your camera so others can see you
                </h2>
                <p className="text-sm text-gray-400">
                  You can turn off your camera at any time.
                </p>
                <Button
                  onClick={() => setCameraPermission(true)}
                  className="bg-transparent hover:bg-transparent text-blue-500 hover:text-blue-400 p-0"
                >
                  Use camera
                </Button>
              </div>

              {/* Video Controls */}
              <div className="absolute bottom-8 flex items-center justify-center space-x-4 w-full">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-gray-800 border-none hover:bg-gray-700 h-12 w-12"
                >
                  <Camera className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-gray-800 border-none hover:bg-gray-700 h-12 w-12"
                >
                  <Mic className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-gray-800 border-none hover:bg-gray-700 h-12 w-12"
                >
                  <Volume2 className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-gray-800 border-none hover:bg-gray-700 h-12 w-12"
                >
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6 border-l border-gray-800">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative h-24 w-24 rounded-full overflow-hidden border-2 border-gray-700">
                  <Image
                    src={`https://instagram-api.softclub.tj/images/${profileById.image}`}
                    alt="Profile picture"
                    width={96}
                    height={96}
                    className="object-cover"
                  />
                </div>
                <h2 className="text-xl font-medium">
                  {profileById.userName || "жавунов имрон"}
                </h2>
                <p className="text-sm text-gray-400">Ready to call?</p>
                <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6">
                  Start call
                </Button>
              </div>
            </div>
            <button
              onClick={toggleModal}
              className="absolute top-4 right-4 text-white hover:text-gray-300"
            >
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
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GetChatByID;
