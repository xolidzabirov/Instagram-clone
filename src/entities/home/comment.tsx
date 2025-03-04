// "use client"

// import React, { useState } from 'react'
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuGroup,
//     DropdownMenuItem,
//     DropdownMenuLabel,
//     DropdownMenuPortal,
//     DropdownMenuSeparator,
//     DropdownMenuShortcut,
//     DropdownMenuSub,
//     DropdownMenuSubContent,
//     DropdownMenuSubTrigger,
//     DropdownMenuTrigger,
// } from "@/shared/ui/dropdown-menu"
// import { axiosRequest } from '@/shared/utils/axiosRequest'

// const Comment = ({ setModal, postId, commentCount }: { setModal: any, postId: any, commentCount: any }) => {

//     // states 
//     let [commentCounter, setCommentCounter] = useState<number>(commentCount)
//     let [commentValue, setCommentValue] = useState<string>("");


//     // sendSmile
//     function sendSmile(e: any) {
//         return setCommentValue(commentValue + e)
//     }


//     // post comment 
//     async function postComment(postId: any, commentCount: any, event: any) {
//         event.preventDefault()
//         try {
//             await axiosRequest.post("/Post/add-comment", {
//                 "comment": commentValue,
//                 "postId": postId
//             })
//             setCommentValue("")
//             setCommentCounter(commentCounter + 1)
//         } catch (error) {
//             console.error(error);
//         }
//     }



//     // smiles
//     const smiles = [
//         "😂",
//         "😮",
//         "😍",
//         "😢",
//         "👏",
//         "🔥",
//         "🎉",
//         "💯",
//         "❤️",
//         "🤣",
//         "🥰",
//         "😘",
//         "😭",
//         "😊",
//     ];
//     const smilesSecond = [
//         "😀",
//         "😃",
//         "😄",
//         "😁",
//         "😆",
//         "😅",
//         "🤣",
//         "😂",
//         "🙂",
//         "🙃",
//         "😉",
//         "😊",
//         "😇",
//         "🥰",
//         "😍",
//         "🤩",
//         "😘",
//         "😗",
//         "😚",
//         "😙",
//         "😋",
//         "😛",
//         "😜",
//     ];


//     return (
//         <div>
//             <p onClick={() => { setModal(true) }} className='text-gray-400 text-[16px] font-semibold '>View all comments ({commentCounter})</p>
//             <form onSubmit={(event) => postComment(postId, commentCount, event)}>
//                 <div className="w-[470px] h-[50px] flex justify-between p-[5px]">
//                     <input className='outline-none p-[10px_0px] w-[400px] h-[35px] '
//                         value={commentValue}
//                         onChange={(e) => setCommentValue(e.target.value)}
//                         placeholder='Add a comment...'
//                         type="text"
//                     />
//                     <button type='submit' className='flex items-center gap-[5px] '><p className='text-blue-600 font-semibold '>{commentValue.length >= 1 ? "Send" : ""}</p>
//                         <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                                 <svg aria-label="Смайлик" className="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="13" role="img" viewBox="0 0 24 24" width="13">
//                                     <title>Смайлик</title>
//                                     <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z">
//                                     </path>
//                                 </svg>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent className="w-56">
//                                 <DropdownMenuLabel>
//                                     <h1>Самые популярные</h1>
//                                     <div className="flex items-center justify-between flex-wrap p-[5px_8px] cursor-pointer ">
//                                         {smiles.map((e) => {
//                                             return <h1 className='w-[50px] h-[50px] ' key={e}>
//                                                {e}
//                                             </h1>
//                                         })}
//                                     </div>
//                                 </DropdownMenuLabel>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuGroup>
//                                     <DropdownMenuItem>
//                                         Profile
//                                         <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem>
//                                         Billing
//                                         <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem>
//                                         Settings
//                                         <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem>
//                                         Keyboard shortcuts
//                                         <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                 </DropdownMenuGroup>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuGroup>
//                                     <DropdownMenuItem>Team</DropdownMenuItem>
//                                     <DropdownMenuSub>
//                                         <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
//                                         <DropdownMenuPortal>
//                                             <DropdownMenuSubContent>
//                                                 <DropdownMenuItem>Email</DropdownMenuItem>
//                                                 <DropdownMenuItem>Message</DropdownMenuItem>
//                                                 <DropdownMenuSeparator />
//                                                 <DropdownMenuItem>More...</DropdownMenuItem>
//                                             </DropdownMenuSubContent>
//                                         </DropdownMenuPortal>
//                                     </DropdownMenuSub>
//                                     <DropdownMenuItem>
//                                         New Team
//                                         <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                 </DropdownMenuGroup>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuItem>GitHub</DropdownMenuItem>
//                                 <DropdownMenuItem>Support</DropdownMenuItem>
//                                 <DropdownMenuItem disabled>API</DropdownMenuItem>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuItem>
//                                     Log out
//                                     <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
//                                 </DropdownMenuItem>
//                             </DropdownMenuContent>
//                         </DropdownMenu>
//                     </button>
//                 </div>
//             </form>
//         </div>
//     )
// }

// export default Comment



// "use client"

// import React, { useState } from 'react'
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuGroup,
//     DropdownMenuItem,
//     DropdownMenuLabel,
//     DropdownMenuPortal,
//     DropdownMenuSeparator,
//     DropdownMenuShortcut,
//     DropdownMenuSub,
//     DropdownMenuSubContent,
//     DropdownMenuSubTrigger,
//     DropdownMenuTrigger,
// } from "@/shared/ui/dropdown-menu"
// import { axiosRequest } from '@/shared/utils/axiosRequest'

// const Comment = ({ setModal, postId, commentCount }: { setModal: any, postId: any, commentCount: any }) => {

//     // states 
//     let [commentCounter, setCommentCounter] = useState<number>(commentCount)
//     let [commentValue, setCommentValue] = useState<string>("");


//     // sendSmile
//     function sendSmile(e: any) {
//         return setCommentValue(commentValue + e)
//     }


//     // post comment 
//     async function postComment(postId: any, commentCount: any, event: any) {
//         event.preventDefault()
//         try {
//             await axiosRequest.post("/Post/add-comment", {
//                 "comment": commentValue,
//                 "postId": postId
//             })
//             setCommentValue("")
//             setCommentCounter(commentCounter + 1)
//         } catch (error) {
//             console.error(error);
//         }
//     }



//     // smiles
//     const smiles = [
//         "😂",
//         "😮",
//         "😍",
//         "😢",
//         "👏",
//         "🔥",
//         "🎉",
//         "💯",
//         "❤️",
//         "🤣",
//         "🥰",
//         "😘",
//         "😭",
//         "😊",
//     ];
//     const smilesSecond = [
//         "😀",
//         "😃",
//         "😄",
//         "😁",
//         "😆",
//         "😅",
//         "🤣",
//         "😂",
//         "🙂",
//         "🙃",
//         "😉",
//         "😊",
//         "😇",
//         "🥰",
//         "😍",
//         "🤩",
//         "😘",
//         "😗",
//         "😚",
//         "😙",
//         "😋",
//         "😛",
//         "😜",
//     ];


//     return (
//         <div>
//             <p onClick={() => { setModal(true) }} className='text-gray-400 text-[16px] font-semibold '>View all comments ({commentCounter})</p>
//             <form onSubmit={(event) => postComment(postId, commentCount, event)}>
//                 <div className="w-[470px] h-[50px] flex justify-between p-[5px]">
//                     <input className='outline-none p-[10px_0px] w-[400px] h-[35px] '
//                         value={commentValue}
//                         onChange={(e) => setCommentValue(e.target.value)}
//                         placeholder='Add a comment...'
//                         type="text"
//                     />
//                     <button type='submit' className='flex items-center gap-[5px] '><p className='text-blue-600 font-semibold '>{commentValue.length >= 1 ? "Send" : ""}</p>
//                         <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                                 <svg aria-label="Смайлик" className="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="13" role="img" viewBox="0 0 24 24" width="13">
//                                     <title>Смайлик</title>
//                                     <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z">
//                                     </path>
//                                 </svg>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent className="w-56">
//                                 <DropdownMenuLabel>
//                                     <h1>Самые популярные</h1>
//                                     <div className="flex items-center justify-between flex-wrap p-[5px_8px] cursor-pointer ">
//                                         {smiles.map((e) => {
//                                             return <h1 className='w-[50px] h-[50px] ' key={e}>
//                                                {e}
//                                             </h1>
//                                         })}
//                                     </div>
//                                 </DropdownMenuLabel>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuGroup>
//                                     <DropdownMenuItem>
//                                         Profile
//                                         <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem>
//                                         Billing
//                                         <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem>
//                                         Settings
//                                         <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem>
//                                         Keyboard shortcuts
//                                         <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                 </DropdownMenuGroup>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuGroup>
//                                     <DropdownMenuItem>Team</DropdownMenuItem>
//                                     <DropdownMenuSub>
//                                         <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
//                                         <DropdownMenuPortal>
//                                             <DropdownMenuSubContent>
//                                                 <DropdownMenuItem>Email</DropdownMenuItem>
//                                                 <DropdownMenuItem>Message</DropdownMenuItem>
//                                                 <DropdownMenuSeparator />
//                                                 <DropdownMenuItem>More...</DropdownMenuItem>
//                                             </DropdownMenuSubContent>
//                                         </DropdownMenuPortal>
//                                     </DropdownMenuSub>
//                                     <DropdownMenuItem>
//                                         New Team
//                                         <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
//                                     </DropdownMenuItem>
//                                 </DropdownMenuGroup>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuItem>GitHub</DropdownMenuItem>
//                                 <DropdownMenuItem>Support</DropdownMenuItem>
//                                 <DropdownMenuItem disabled>API</DropdownMenuItem>
//                                 <DropdownMenuSeparator />
//                                 <DropdownMenuItem>
//                                     Log out
//                                     <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
//                                 </DropdownMenuItem>
//                             </DropdownMenuContent>
//                         </DropdownMenu>
//                     </button>
//                 </div>
//             </form>
//         </div>
//     )
// }

// export default Comment



// "use client"

// import React, { useState } from 'react'
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuTrigger,
//     DropdownMenuLabel,
//     DropdownMenuSeparator,
//     DropdownMenuItem,
//     DropdownMenuGroup,
// } from "@/shared/ui/dropdown-menu"
// import { axiosRequest } from '@/shared/utils/axiosRequest'

// const emojiCategories = {
//     "Популярные": ["😂", "🤣", "😍", "😘", "🥰", "😊", "❤️", "🔥", "💯", "👏", "🎉", "😢", "😮", "🤩", "😎", "🙌"],
//     "Эмоции и люди": ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "☺️", "😊", "😇", "🙂", "🙃", "😉", "😍", "😘", "😗", "😙", "😚", "🤗"],
//     "Животные и природа": ["🐶", "🐱", "🦁", "🐯", "🦊", "🐻", "🐼", "🐨", "🦄", "🐴", "🐸", "🐰", "🦓", "🦒", "🦔", "🦢", "🦩", "🐍", "🐢", "🐙"],
//     "Еда и напитки": ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🥕", "🌽", "🥒"],
//     "Активность": ["⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸", "🥊", "🥋", "🎽", "🏋️‍♂️", "🤼‍♀️", "🤸‍♂️", "⛹️‍♂️", "🤺", "⛷️"],
//     "Предметы": ["⌚", "📱", "💻", "🖥️", "🖨️", "🖱️", "💡", "🔦", "📡", "📞", "📟", "📠", "📺", "📻", "🎙️", "📷", "📹", "🎥", "📽️", "🎞️"]
// };

// const Comment = ({ setModal, postId, commentCount }) => {
//     const [commentCounter, setCommentCounter] = useState(commentCount);
//     const [commentValue, setCommentValue] = useState("");

//     const sendSmile = (emoji) => {
//         setCommentValue((prev) => prev + emoji);
//     };

//     const postComment = async (event) => {
//         event.preventDefault();
//         try {
//             await axiosRequest.post("/Post/add-comment", {
//                 comment: commentValue,
//                 postId: postId,
//             });
//             setCommentValue("");
//             setCommentCounter((prev) => prev + 1);
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     return (
//         <div>
//             <p onClick={() => setModal(true)} className='text-gray-400 text-[16px] font-semibold'>
//                 View all comments ({commentCounter})
//             </p>
//             <form onSubmit={postComment}>
//                 <div className="w-[470px] h-[50px] flex justify-between p-[5px]">
//                     <input
//                         className='outline-none p-[10px_0px] w-[400px] h-[35px]'
//                         value={commentValue}
//                         onChange={(e) => setCommentValue(e.target.value)}
//                         placeholder='Add a comment...'
//                         type="text"
//                     />
//                     <button type='submit' className='flex items-center gap-[5px]'>
//                         <p className='text-blue-600 font-semibold'>{commentValue.length > 0 ? "Send" : ""}</p>
//                         <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                                 <span className="cursor-pointer text-lg">😊</span>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent className="w-auto p-2 overflow-y-scroll ">
//                                 {Object.entries(emojiCategories).map(([category, emojis]) => (
//                                     <div key={category} className="mb-2 ">
//                                         <DropdownMenuLabel className="font-semibold text-gray-700">{category}</DropdownMenuLabel>
//                                         <div className="grid grid-cols-6 gap-2 p-2">
//                                             {emojis.map((emoji) => (
//                                                 <span
//                                                     key={emoji}
//                                                     className="text-2xl cursor-pointer w-[40px] h-[40px] flex items-center justify-center hover:bg-gray-200 rounded-lg"
//                                                     onClick={() => sendSmile(emoji)}
//                                                 >
//                                                     {emoji}
//                                                 </span>
//                                             ))}
//                                         </div>
//                                         <DropdownMenuSeparator />
//                                     </div>
//                                 ))}
//                             </DropdownMenuContent>
//                         </DropdownMenu>
//                     </button>
//                 </div>
//             </form>
//         </div>
//     );
// };

// export default Comment;



"use client"

import React, { useState } from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/shared/ui/dropdown-menu"
import { axiosRequest } from '@/shared/utils/axiosRequest'
import { title } from 'process';

interface CommentProps {
    setModal: (value: boolean) => void;
    postId: string;
    commentCount: number;
}

const emojiCategories = [
    {
        title: "Популярные",
        emojis: ["😂", "😮", "😍", "😢", "👏", "🔥", "🎉", "💯", "❤️", "🤣", "🥰", "😘", "😭", "😊"]
    },
    {
        title: "Дополнительно",
        emojis: ["😀", "😃", "😄", "😁", "😆", "😅", "🙂", "🙃", "😉", "😊", "😇", "🥰", "😍", "🤩"]
    },
    {
        title: "Эмоции и люди",
        emojis: ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "☺️", "😊", "😇", "🙂", "🙃", "😉", "😍", "😘", "😗", "😙", "😚", "🤗"]
    },
    {
        title: "Животные и природа",
        emojis: ["🐶", "🐱", "🦁", "🐯", "🦊", "🐻", "🐼", "🐨", "🦄", "🐴", "🐸", "🐰", "🦓", "🦒", "🦔", "🦢", "🦩", "🐍", "🐢", "🐙"]
    },
    {
        title: "Еда и напитки",
        emojis: ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🥕", "🌽", "🥒"]
    },
    {
        title: "Активность",
        emojis: ["⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸", "🥊", "🥋", "🎽", "🏋️‍♂️", "🤼‍♀️", "🤸‍♂️", "⛹️‍♂️", "🤺", "⛷️"],
    },
    {
        title: "Предметы",
        emojis: ["⌚", "📱", "💻", "🖥️", "🖨️", "🖱️", "💡", "🔦", "📡", "📞", "📟", "📠", "📺", "📻", "🎙️", "📷", "📹", "🎥", "📽️", "🎞️"]
    }
];

const Comment: React.FC<CommentProps> = ({ setModal, postId, commentCount }) => {
    const [commentCounter, setCommentCounter] = useState<number>(commentCount);
    const [commentValue, setCommentValue] = useState<string>("");

    const sendSmile = (emoji: string) => setCommentValue((prev) => prev + emoji);

    const postComment = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!commentValue.trim()) return;

        try {
            await axiosRequest.post("/Post/add-comment", {
                comment: commentValue,
                postId,
            });
            setCommentValue("");
            setCommentCounter((prev) => prev + 1);
        } catch (error) {
            console.error("Ошибка при отправке комментария:", error);
        }
    };

    return (
        <div>
            <p onClick={() => setModal(true)} className="text-gray-400 text-[16px] cursor-pointer">
                View all comments ({commentCounter})
            </p>

            <form onSubmit={postComment} className="flex items-center justify-between gap-2 w-[470px] h-[50px] ">
                <input
                    className="outline-none w-[400px] h-[35px] "
                    value={commentValue}
                    onChange={(e) => setCommentValue(e.target.value)}
                    placeholder="Add a comment..."
                    type="text"
                />

                <button type="submit" className="text-blue-600 font-semibold">
                    {commentValue ? "Send" : ""}
                </button>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="p-1 ">
                            😊
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[250px] h-[200px] p-2 flex flex-col overflow-auto">
                        {emojiCategories.map((category) => (
                            <div key={category.title}>
                                <DropdownMenuLabel>{category.title}</DropdownMenuLabel>
                                <div className="flex flex-wrap gap-1 p-2">
                                    {category.emojis.map((emoji) => (
                                        <span
                                            key={emoji}
                                            className="cursor-pointer text-xl"
                                            onClick={() => sendSmile(emoji)}
                                        >
                                            {emoji}
                                        </span>
                                    ))}
                                </div>
                                <DropdownMenuSeparator />
                            </div>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </form>
        </div>
    );
};

export default Comment;