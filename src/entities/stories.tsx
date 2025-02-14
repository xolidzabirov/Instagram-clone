"use client"
import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useState } from 'react'
import InstaStories from 'react-insta-stories';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/shared/ui/carousel"
import { todo } from 'node:test';

const Stories = () => {
    // url api story
    let api = "Story/get-stories"

    // states
    let [stories, setStories] = useState([])
    let [logoStory, setLogoStory] = useState([])
    let [storiesModal, setStoriesModal] = useState<boolean>(false)
    let [soundStory, setSoundStory] = useState<boolean>(false)

    // get story
    async function getStories() {
        try {
            let { data } = await axiosRequest.get(api)
            const stories = data?.map((post: any) => {
                return post.stories.map((story: any) => {
                    return {
                        url: `https://instagram-api.softclub.tj/images/${story.fileName}`,
                        duration: 3500,
                        header: {
                            heading: `https://instagram-api.softclub.tj/images/${story.userName}`,
                            subheading: `https://instagram-api.softclub.tj/images/${story.content}`,
                            profileImage: `https://instagram-api.softclub.tj/images/${story.userImage}`,
                        }
                    }
                })

            }

            )
            console.log(stories)

            setStories(stories)
            setLogoStory(data)
        } catch (error) {
            console.error(error);
        }
    }


    useEffect(() => {
        getStories()
    }, [])

    return (
        <>
            {
                storiesModal && (<div className='bg-gray-950 bg-cover bg-center text-white w-[100%] h-[100%] fixed z-[100] left-0 top-0 '>
                    <div className="flex items-center justify-between w-[98%] m-[15px_auto] ">
                        <div className="xjbqb8w x1ypdohk xw7yly9 xktsk01 x1yztbdb x1d52u69 x10l6tqk x13vifvy x17qophe"><a className="x1i10hfl xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x972fbf xcfux6l x1qhh985 xm0m39n x9f619 x1ypdohk xt0psk2 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r xexx8yu x4uap5 x18d9i69 xkhd6sd x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz _a6hd" href="/" role="link"><i data-visualcompletion="css-img" aria-label="Instagram" className="inline-block w-[103px] h-[29px] bg-no-repeat" role="img" style={{ backgroundImage: "url('https://static.cdninstagram.com/rsrc.php/v4/yf/r/vI_SRjDNEcR.png')" }}></i></a></div>
                        <svg aria-label="Закрыть" className="x1lliihq x1n2onr6 x9bdzbf " fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24" onClick={() => setStoriesModal(false)}><title>Закрыть</title><polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></polyline><line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354"></line></svg>
                    </div>
                    {/* <Carousel
                        opts={{
                            align: "start",
                            infinite: true,
                        }}
                        className="w-full max-w-sm m-[140px_auto] "
                    > */}
                    {/* <CarouselContent className="relative">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <CarouselItem
                                    key={index}
                                    className="md:basis-1/2 lg:basis-1/3 relative flex justify-center"
                                > */}
                    <div className="p-1 absolute inset-0 flex justify-center items-center">
                        <InstaStories
                            stories={
                                stories.map((e: any) => {
                                    return <>
                                        {
                                            e.map((e: any) => {
                                                console.log(e)
                                                return <>
                                                    {
                                                        e.includes("mp4") ? <video className='w-full h-full ' muted={!soundStory} src={e.fileName}></video>
                                                            :
                                                            <img className='w-full h-full ' src={e.fileName} alt="" />
                                                    }
                                                </>
                                            })
                                }
                                </>
                            })
                        }
                            width={432}
                            height={568}
                        />
                    </div>
                    {/* </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10 bg-opacity-60 rounded-full p-2">
                                <span className="text-white text-xl">‹</span>
                            </CarouselPrevious>
                            <CarouselNext className="absolute top-1/2 right-0 transform -translate-y-1/2 z-10 bg-opacity-60 rounded-full p-2">
                                <span className="text-white text-xl">›</span>
                            </CarouselNext>
                        </Carousel> */}
                </div>)
            }
            <div className='flex items-center gap-[15px] m-[0px_40px] '>
                {logoStory.length === 0 ? (
                    <p>Loading LogoStory...</p>
                ) : (
                    logoStory.map((e: any) => (
                        <div key={e.userId}>
                            <img
                                onClick={() => setStoriesModal(true)}
                                className="min-w-[65px] max-w-[65px] min-h-[65px] max-h-[65px] rounded-[50%] m-auto "
                                src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"}
                                alt=""
                            />
                            <p className="text-center">{e.userName}</p>
                        </div>
                    ))
                )}
            </div >
        </>
    )
}

export default Stories





// components/StoriesList.js
// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import DeleteStoryButton from './deleteStory';
// import StoryModal from '../shared/ui/storyModal';

// const StoriesList = () => {
//   const [stories, setStories] = useState([]);
//   const [activeStory, setActiveStory] = useState(null);

//   // Функция для получения всех историй
//   const fetchStories = async () => {
//     try {
//       const response = await axios.get('https://instagram-api.softclub.tj/Story/get-stories');
//       setStories(response.data);
//     } catch (error) {
//       console.error('Error fetching stories:', error);
//     }
//   };

//   useEffect(() => {
//     fetchStories();
//   }, []);

//   return (
//     <div className="flex flex-col items-center space-y-6">
//       <div className="w-full max-w-lg">
//         <h1 className="text-2xl font-bold mb-4 text-center">Instagram Stories</h1>

//         {/* Список историй */}
//         <div className="flex space-x-4 overflow-x-auto">
//           {stories.map((story) => (
//             <div key={story.userId} className="relative w-24 h-24 rounded-full overflow-hidden cursor-pointer">
//               <img
//                 src={story.userImage}
//                 alt="Story"
//                 className="w-full h-full object-cover"
//                 onClick={() => setActiveStory(story)} // При клике открываем модальное окно
//               />
//               {/* Кнопка для удаления истории */}
//               <DeleteStoryButton storyId={story.userId} fetchStories={fetchStories} />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Модальное окно для просмотра истории */}
//       {activeStory && (
//         <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />
//       )}
//     </div>
//   );
// };

// export default StoriesList;


// "use client"

// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import DeleteStoryButton from './deleteStory';
// import StoryModal from '../shared/ui/storyModal';

// const StoriesList = () => {
//   const [stories, setStories] = useState([]);
//   const [activeStory, setActiveStory] = useState(null);

//   // Функция для получения всех историй
//   const fetchStories = async () => {
//     try {
//       const response = await axios.get('https://instagram-api.softclub.tj/Story/get-stories');
//       setStories(response.data);
//     } catch (error) {
//       console.error('Error fetching stories:', error);
//     }
//   };

//   useEffect(() => {
//     fetchStories();
//   }, []);

//   return (
//     <div className="flex flex-col items-center space-y-6">
//       <div className="w-full max-w-lg">
//         <h1 className="text-2xl font-bold mb-4 text-center">Instagram Stories</h1>

//         {/* Список историй */}
//         <div className="flex space-x-4 overflow-x-auto">
//           {stories.map((story) => (
//             <div key={story.userId} className="relative w-24 h-24 rounded-full overflow-hidden cursor-pointer">
//               <img
//                 src={story.userImage}
//                 alt="Story"
//                 className="w-full h-full object-cover"
//                 onClick={() => setActiveStory(story)} // При клике открываем модальное окно
//               />
//               {/* Кнопка для удаления истории */}
//               <DeleteStoryButton storyId={story.userId} fetchStories={fetchStories} />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Модальное окно для просмотра истории */}
//       {activeStory && (
//         <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />
//       )}
//     </div>
//   );
// };

// export default StoriesList;