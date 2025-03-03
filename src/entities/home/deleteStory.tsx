// "use client"

// // components/DeleteStoryButton.js
// import axios from 'axios';

// const DeleteStoryButton = ({ storyId, fetchStories }) => {
//   const deleteStory = async () => {
//     try {
//       await axios.post('https://instagram-api.softclub.tj/Story/DeleteStory', { storyId });
//       fetchStories(); // Обновить список историй после удаления
//     } catch (error) {
//       console.error('Error deleting story:', error);
//     }
//   };

//   return (
//     <button
//       onClick={deleteStory}
//       className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 m-2"
//     >
//       🗑️
//     </button>
//   );
// };

// export default DeleteStoryButton;