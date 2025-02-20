export default function NotificationModal({set}:{set:boolean}){
    return (
      <div
      className={`fixed top-[100px] left-[350px] shadow-2xl rounded-lg w-[380px] h-[350px] bg-white text-black p-[10px] border transition-transform duration-1000 ease-in-out transform ${
        set ? "translate-x-0" : "-translate-x-[800px]"
      }`}
      >
        
      </div>
    )
}