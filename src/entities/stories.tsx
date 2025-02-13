"use client"
import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useState } from 'react'

const Stories = () => {
    // url api story
    let api = "https://instagram-api.softclub.tj/Story/get-stories"

    // states
    let [stories, setStories] = useState([])
    let [storiesModal, setStoriesModal] = useState(false)

    // get story
    async function getStories() {
        try {
            let { data } = await axiosRequest.get(api, {
                headers: { Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzaWQiOiI5ZjU1YzRmOC1jNDUzLTQzNWQtYmM1My01YTc3ZWYwY2ZkY2QiLCJuYW1lIjoic3RyaW5nIiwiZW1haWwiOiJzdHJpbmciLCJzdWIiOiI4ODg5YmViZC0zM2RjLTQxZjktOWIxMC01YjUxZmNlOWFiYWUuanBnIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiVXNlciIsImV4cCI6MTczOTI2NzUzNCwiaXNzIjoiaW5zdGFncmFtLWdyb3VwIiwiYXVkIjoiaW5zdGFncmFtLWFwaSJ9.Dr9GktvjKlzg5v_xEs0ZKyPx76u3R5pBQKY9OGwzxgc" }
            })
            setStories(data)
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
                storiesModal && (<div className='bg-gray-600 bg-cover bg-center text-white w-[100%] h-[100%] fixed z-[100] left-0 top-0 '>
                    <div className="flex items-center justify-between w-[98%] m-[15px_auto] ">
                        <div className="xjbqb8w x1ypdohk xw7yly9 xktsk01 x1yztbdb x1d52u69 x10l6tqk x13vifvy x17qophe"><a className="x1i10hfl xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x972fbf xcfux6l x1qhh985 xm0m39n x9f619 x1ypdohk xt0psk2 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r xexx8yu x4uap5 x18d9i69 xkhd6sd x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz _a6hd" href="/" role="link"><i data-visualcompletion="css-img" aria-label="Instagram" className="inline-block w-[103px] h-[29px] bg-no-repeat" role="img" style={{ backgroundImage: "url('https://static.cdninstagram.com/rsrc.php/v4/yf/r/vI_SRjDNEcR.png')" }}></i></a></div>
                        <svg aria-label="Закрыть" className="x1lliihq x1n2onr6 x9bdzbf " fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24" onClick={() => setStoriesModal(false)}><title>Закрыть</title><polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></polyline><line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354"></line></svg>
                    </div>
                </div>)
            }
            <div className='flex items-center overflow-x-scroll gap-[15px] m-[0px_40px] '>
                {stories.length === 0 ? (
                    <p>Loading stories...</p>
                ) : (
                    stories.map((e: any) => (
                        <div key={e.userName}>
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