// "use client"

// // components/StoryModal.js
// import { Dialog, DialogContent, DialogClose } from '@radix-ui/react-dialog';
// import { motion } from 'framer-motion';

// const StoryModal = ({ story, onClose }) => {
//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center">
//         <motion.div
//           className="w-full max-w-xl relative bg-white rounded-lg"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//         >
//           <img
//             src={story.image_url}
//             alt="Active Story"
//             className="w-full h-full object-cover rounded-lg"
//           />
//           <DialogClose className="absolute top-2 right-2 text-white">X</DialogClose>
//         </motion.div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default StoryModal;