// "use client"

// // components/AddStoryForm.js
// import { useState } from 'react';
// import axios from 'axios';

// const AddStoryForm = ({ fetchStories }) => {
//   const [newStoryUrl, setNewStoryUrl] = useState('');

//   const addStory = async () => {
//     if (newStoryUrl.trim() === '') {
//       alert('Please provide a valid URL for the story image.');
//       return;
//     }

//     try {
//       await axios.post('https://instagram-api.softclub.tj/Story/AddStories', {
//         image_url: newStoryUrl,
//       });
//       setNewStoryUrl(''); // Очистить поле после добавления
//       fetchStories(); // Обновить список историй
//     } catch (error) {
//       console.error('Error adding story:', error);
//     }
//   };

//   return (
//     <div className="flex space-x-4 mb-6">
//       <input
//         type="text"
//         value={newStoryUrl}
//         onChange={(e) => setNewStoryUrl(e.target.value)}
//         placeholder="Enter image URL for new story"
//         className="p-2 border border-gray-300 rounded"
//       />
//       <button
//         onClick={addStory}
//         className="px-4 py-2 bg-blue-500 text-white rounded"
//       >
//         Add Story
//       </button>
//     </div>
//   );
// };

// export default AddStoryForm;