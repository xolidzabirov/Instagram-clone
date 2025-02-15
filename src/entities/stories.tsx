"use client";
import { axiosRequest } from '@/shared/utils/axiosRequest';
import React, { useEffect, useState } from 'react';
import InstaStories from 'react-insta-stories';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/shared/ui/carousel";

const Stories = () => {
  const api = "Story/get-stories"; // API URL

  // State variables
  const [stories, setStories] = useState([]);
  const [logoStory, setLogoStory] = useState([]);
  const [storiesModal, setStoriesModal] = useState<boolean>(false);
  const [soundStory, setSoundStory] = useState<boolean>(false);

  // Function to check if the URL is a video
  const isVideo = (url: string) => {
    const videoExtensions = ['.mp4', '.webm', '.avi', '.mov', '.mkv'];
    return videoExtensions.some(ext => url.endsWith(ext));
  };

  // Function to fetch stories from the API
  async function getStories() {
    try {
      const { data } = await axiosRequest.get(api);
      const flattenedStories = data?.map((post: any) => {
        return post.stories.map((story: any) => ({
          url: `https://instagram-api.softclub.tj/images/${story.fileName}`,
          duration: 4000,
          header: {
            heading: post.userName,
            subheading: post.userName,
            profileImage: post.userImage ? `https://instagram-api.softclub.tj/images/${post.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s",
            ago: story.createAt
          }
        }));
      }).flat(); // Flatten array
      setStories(flattenedStories);
      setLogoStory(data); // Set the logo story data
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getStories(); // Fetch stories on mount
  }, []);

  // Close the modal on clicking the close button
  const handleCloseModal = () => {
    setStoriesModal(false); // Close modal
  };

  return (
    <>
      {/* Modal for Stories */}
      {storiesModal && (
        <div className='bg-slate-950 bg-cover bg-center text-white w-[100%] h-[100%] fixed z-[100] left-0 top-0'>
          <div className="flex items-center justify-between w-[98%] m-[15px_auto] ">
            <div>
              <a href="/" role="link">
                <i className="inline-block w-[103px] h-[29px] bg-no-repeat" style={{ backgroundImage: "url('https://static.cdninstagram.com/rsrc.php/v4/yf/r/vI_SRjDNEcR.png')" }}></i>
              </a>
            </div>
            <svg 
              aria-label="Закрыть" 
              fill="currentColor" 
              height="24" 
              width="24" 
              onClick={handleCloseModal} // Corrected to close modal
              className="cursor-pointer"
            >
              <polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></polyline>
              <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354"></line>
            </svg>
          </div>
          <div className="absolute inset-0 flex justify-center items-center p-1">
            <InstaStories
              stories={stories.map((story: any) => ({
                url: story.url,
                duration: story.duration,
                header: story.header,
                renderStory: (url: string) => isVideo(url) ? (
                  <video key={url} className="w-full h-full" muted={!soundStory} controls>
                    <source src={url} type="video/mp4" />
                    Sorry, your browser does not support the video tag.
                  </video>
                ) : (
                  <img key={url} src={url} alt="story" className="w-full h-full" />
                )
              }))}
              width={432}
              height={568}
              loop={true}
              keyboardNavigation={true}
              isPaused={false}
              onStoryEnd={() => console.log('Story ended')}
              onStoryChange={(index) => console.log(`Story changed to ${index}`)}
            />
          </div>
        </div>
      )}

      {/* Preview Carousel */}
      <div className='flex items-center gap-[15px] m-[0px_40px]'>
        {logoStory.length === 0 ? (
          <p>Loading LogoStory...</p>
        ) : (
          <Carousel opts={{ align: "start" }} className="w-full max-w-sm">
            <CarouselContent>
              {logoStory.map((e: any) => (
                <CarouselItem key={e.userId} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 items-c ">
                    <img
                      onClick={() => setStoriesModal(true)}
                      className="min-w-[65px] max-w-[65px] min-h-[65px] max-h-[65px] rounded-[50%] m-auto"
                      src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"}
                      alt={e.userName}
                    />
                    <p className="text-center">{e.userName}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        )}
      </div>
    </>
  );
};

export default Stories;




// "use client";
// import { axiosRequest } from '@/shared/utils/axiosRequest';
// import React, { useEffect, useState } from 'react';
// import InstaStories from 'react-insta-stories';
// import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/shared/ui/carousel";

// const Stories = () => {
//   const api = "Story/get-stories"; // API URL

//   // State variables
//   const [stories, setStories] = useState([]);
//   const [logoStory, setLogoStory] = useState([]);
//   const [storiesModal, setStoriesModal] = useState<boolean>(false);
//   const [soundStory, setSoundStory] = useState<boolean>(false);

//   // Function to check if the URL is a video
//   const isVideo = (url: string) => {
//     const videoExtensions = ['.mp4', '.webm', '.avi', '.mov', '.mkv'];
//     return videoExtensions.some(ext => url.endsWith(ext));
//   };

//   // Function to calculate time difference
//   const timeAgo = (date: string) => {
//     const storyDate = new Date(date); // Convert story creation date to Date object
//     const now = new Date(); // Get current date
//     const diffInMs = now.getTime() - storyDate.getTime(); // Get the difference in milliseconds

//     const seconds = Math.floor(diffInMs / 1000);
//     const minutes = Math.floor(seconds / 60);
//     const hours = Math.floor(minutes / 60);
//     const days = Math.floor(hours / 24);

//     if (days > 0) {
//       return `${days} day${days > 1 ? 's' : ''} ago`;
//     } else if (hours > 0) {
//       return `${hours} hour${hours > 1 ? 's' : ''} ago`;
//     } else if (minutes > 0) {
//       return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
//     } else {
//       return `${seconds} second${seconds > 1 ? 's' : ''} ago`;
//     }
//   };

//   // Function to fetch stories from the API
//   async function getStories() {
//     try {
//       const { data } = await axiosRequest.get(api);
//       const flattenedStories = data?.map((post: any) => {
//         return post.stories.map((story: any) => ({
//           url: `https://instagram-api.softclub.tj/images/${story.fileName}`,
//           duration: 4000,
//           header: {
//             heading: post.userName,
//             subheading: post.userName,
//             profileImage: post.userImage ? `https://instagram-api.softclub.tj/images/${post.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s",
//             ago: timeAgo(story.createAt) // Call timeAgo function to display the time difference
//           }
//         }));
//       }).flat(); // Flatten array
//       setStories(flattenedStories);
//       setLogoStory(data); // Set the logo story data
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   useEffect(() => {
//     getStories(); // Fetch stories on mount
//   }, []);

//   // Close the modal on clicking the close button
//   const handleCloseModal = () => {
//     setStoriesModal(false); // Close modal
//   };

//   return (
//     <>
//       {/* Modal for Stories */}
//       {storiesModal && (
//         <div className='bg-slate-950 bg-cover bg-center text-white w-[100%] h-[100%] fixed z-[100] left-0 top-0'>
//           <div className="flex items-center justify-between w-[98%] m-[15px_auto] ">
//             <div>
//               <a href="/" role="link">
//                 <i className="inline-block w-[103px] h-[29px] bg-no-repeat" style={{ backgroundImage: "url('https://static.cdninstagram.com/rsrc.php/v4/yf/r/vI_SRjDNEcR.png')" }}></i>
//               </a>
//             </div>
//             <svg 
//               aria-label="Закрыть" 
//               fill="currentColor" 
//               height="24" 
//               width="24" 
//               onClick={handleCloseModal} // Corrected to close modal
//               className="cursor-pointer"
//             >
//               <polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></polyline>
//               <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354"></line>
//             </svg>
//           </div>
//           <div className="absolute inset-0 flex justify-center items-center p-1">
//             <InstaStories
//               stories={stories.map((story: any) => ({
//                 url: story.url,
//                 duration: story.duration,
//                 header: story.header,
//                 renderStory: (url: string) => isVideo(url) ? (
//                   <video key={url} className="w-full h-full" muted={!soundStory} controls>
//                     <source src={url} type="video/mp4" />
//                     Sorry, your browser does not support the video tag.
//                   </video>
//                 ) : (
//                   <img key={url} src={url} alt="story" className="w-full h-full" />
//                 )
//               }))}
//               width={432}
//               height={568}
//               loop={true}
//               keyboardNavigation={true}
//               isPaused={false}
//               onStoryEnd={() => console.log('Story ended')}
//               onStoryChange={(index) => console.log(`Story changed to ${index}`)}
//             />
//           </div>
//         </div>
//       )}

//       {/* Preview Carousel */}
//       <div className='flex items-center gap-[15px] m-[0px_40px]'>
//         {logoStory.length === 0 ? (
//           <p>Loading LogoStory...</p>
//         ) : (
//           <Carousel opts={{ align: "start" }} className="w-full max-w-sm">
//             <CarouselContent>
//               {logoStory.map((e: any) => (
//                 <CarouselItem key={e.userId} className="md:basis-1/2 lg:basis-1/3">
//                   <div className="p-1 items-c ">
//                     <img
//                       onClick={() => setStoriesModal(true)}
//                       className="min-w-[65px] max-w-[65px] min-h-[65px] max-h-[65px] rounded-[50%] m-auto"
//                       src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"}
//                       alt={e.userName}
//                     />
//                     <p className="text-center">{e.userName}</p>
//                   </div>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//             <CarouselPrevious />
//             <CarouselNext />
//           </Carousel>
//         )}
//       </div>
//     </>
//   );
// };

// export default Stories;




// import { axiosRequest } from '@/shared/utils/axiosRequest';
// import React, { useEffect, useState } from 'react';
// import InstaStories from 'react-insta-stories';
// import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/shared/ui/carousel";

// // Функция для вычисления времени, прошедшего с момента публикации истории
// const timeAgo = (timestamp: string) => {
//   const storyDate = new Date(timestamp);
//   const now = new Date();
//   const diffInMilliseconds = now.getTime() - storyDate.getTime();
//   const diffInSeconds = Math.floor(diffInMilliseconds / 1000);
//   const diffInMinutes = Math.floor(diffInSeconds / 60);
//   const diffInHours = Math.floor(diffInMinutes / 60);
//   const diffInDays = Math.floor(diffInHours / 24);

//   if (diffInDays > 0) {
//     return `${diffInDays} день${diffInDays > 1 ? 'я' : ''} назад`;
//   } else if (diffInHours > 0) {
//     return `${diffInHours} час${diffInHours > 1 ? 'а' : ''} назад`;
//   } else if (diffInMinutes > 0) {
//     return `${diffInMinutes} минут${diffInMinutes > 1 ? 'ы' : ''} назад`;
//   } else {
//     return `${diffInSeconds} секунд${diffInSeconds > 1 ? 'ы' : ''} назад`;
//   }
// };

// const Stories = () => {
//   const api = "Story/get-stories"; // API URL

//   // State переменные
//   const [stories, setStories] = useState([]);
//   const [logoStory, setLogoStory] = useState([]);
//   const [storiesModal, setStoriesModal] = useState<boolean>(false);
//   const [soundStory, setSoundStory] = useState<boolean>(false);

//   // Функция для проверки, является ли URL видео
//   const isVideo = (url: string) => {
//     const videoExtensions = ['.mp4', '.webm', '.avi', '.mov', '.mkv'];
//     return videoExtensions.some(ext => url.endsWith(ext));
//   };

//   // Функция для загрузки историй с API
//   async function getStories() {
//     try {
//       const { data } = await axiosRequest.get(api);
//       const flattenedStories = data?.map((post: any) => {
//         return post.stories.map((story: any) => ({
//           url: `https://instagram-api.softclub.tj/images/${story.fileName}`,
//           duration: 4000,
//           header: {
//             heading: post.userName,
//             subheading: post.userName,
//             profileImage: post.userImage ? `https://instagram-api.softclub.tj/images/${post.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s",
//             ago: timeAgo(story.createAt) // Добавляем вычисленное время
//           }
//         }));
//       }).flat(); // Флэттеним массив
//       setStories(flattenedStories);
//       setLogoStory(data); // Сохраняем данные для логотипов
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   useEffect(() => {
//     getStories(); // Загружаем истории при монтировании
//   }, []);

//   // Закрытие модала
//   const handleCloseModal = () => {
//     setStoriesModal(false); // Закрытие модала
//   };

//   return (
//     <>
//       {/* Модал для историй */}
//       {storiesModal && (
//         <div className='bg-slate-950 bg-cover bg-center text-white w-[100%] h-[100%] fixed z-[100] left-0 top-0'>
//           <div className="flex items-center justify-between w-[98%] m-[15px_auto] ">
//             <div>
//               <a href="/" role="link">
//                 <i className="inline-block w-[103px] h-[29px] bg-no-repeat" style={{ backgroundImage: "url('https://static.cdninstagram.com/rsrc.php/v4/yf/r/vI_SRjDNEcR.png')" }}></i>
//               </a>
//             </div>
//             <svg 
//               aria-label="Закрыть" 
//               fill="currentColor" 
//               height="24" 
//               width="24" 
//               onClick={handleCloseModal} 
//               className="cursor-pointer"
//             >
//               <polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></polyline>
//               <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354"></line>
//             </svg>
//           </div>
//           <div className="absolute inset-0 flex justify-center items-center p-1">
//             <InstaStories
//               stories={stories.map((story: any) => ({
//                 url: story.url,
//                 duration: story.duration,
//                 header: {
//                   ...story.header,
//                   ago: timeAgo(story.header.ago), // Добавляем время
//                 },
//                 renderStory: (url: string) => isVideo(url) ? (
//                   <div className="relative w-full h-full">
//                     <video key={url} className="w-full h-full" muted={!soundStory} controls>
//                       <source src={url} type="video/mp4" />
//                       Sorry, your browser does not support the video tag.
//                     </video>
//                     {/* Иконка без звука, если видео */}
//                     <div className="absolute top-2 right-2">
//                       <i className={`fa ${soundStory ? 'fa-volume-up' : 'fa-volume-mute'} text-white`}></i>
//                     </div>
//                     {/* Иконка паузы, если видео */}
//                     <div className="absolute top-2 left-2">
//                       <i className="fa fa-pause text-white"></i>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="relative w-full h-full">
//                     <img key={url} src={url} alt="story" className="w-full h-full object-cover" onError={(e) => e.target.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"} />
//                     {/* Иконка паузы, если изображение */}
//                     <div className="absolute top-2 left-2">
//                       <i className="fa fa-pause text-white"></i>
//                     </div>
//                   </div>
//                 ),
//               }))}
//               width={432}
//               height={568}
//               loop={true}
//               keyboardNavigation={true}
//               isPaused={false}
//               onStoryEnd={() => console.log('Story ended')}
//               onStoryChange={(index) => console.log(`Story changed to ${index}`)}
//             />
//           </div>
//         </div>
//       )}

//       {/* Превью карусель */}
//       <div className='flex items-center gap-[15px] m-[0px_40px]'>
//         {logoStory.length === 0 ? (
//           <p>Loading LogoStory...</p>
//         ) : (
//           <Carousel opts={{ align: "start" }} className="w-full max-w-sm">
//             <CarouselContent>
//               {logoStory.map((e: any) => (
//                 <CarouselItem key={e.userId} className="md:basis-1/2 lg:basis-1/3">
//                   <div className="p-1 items-c">
//                     <img
//                       onClick={() => setStoriesModal(true)}
//                       className="min-w-[65px] max-w-[65px] min-h-[65px] max-h-[65px] rounded-[50%] m-auto"
//                       src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}` : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"}
//                       alt={e.userName}
//                     />
//                     <p className="text-center">{e.userName}</p>
//                     {/* Отображаем время создания */}
//                     <p className="text-center text-sm text-gray-400">{timeAgo(e.createAt)}</p>
//                   </div>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//             <CarouselPrevious />
//             <CarouselNext />
//           </Carousel>
//         )}
//       </div>
//     </>
//   );
// };

// export default Stories;
