'use client'

import { setCreateModal, setDropModal } from "@/entities/create/reducers/creatSlice"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/shared/ui/sidebar"
import { axiosRequest } from "@/shared/utils/axiosRequest"
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover"
import { SquarePlus, User } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"

export default function Create({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: any }) {

  const dispatch = useDispatch()

  const { createModal, modalDrop } = useSelector((store) => store.create)

  const [backModal, setBackModal] = useState(false)
  const [rotate, setRotate] = useState(false)
  const [rotate1, setRotate1] = useState(false)
  const [rotate2, setRotate2] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false);

  const [cntModal, setCntModal] = useState(1);
  const [files, setFiles] = useState([])
  const [props, setProps] = useState({ title: "", desc: "" })
  const filesRef = useRef(null);
  const [img, setImg] = useState(null)

  const handleFileChange = (e) => {
    const filess = e.target.files;
    if (filess && filess[0]) {
      setFiles(filess);
      setImg(filess[0]);  // Ensure img is a File object
      setCntModal(2);
    }
  };

  // async function addPost({formData}:{formData: any}) {
  //   try{  
  //     await axiosRequest.post('/Post/add-post', formData);
  //     return 
  //   }catch(error){
  //     console.log(error)
  //   }
  // }

  async function addMyPost() {
    const formData = new FormData;

    if (props.title && props.desc) {
      formData.append('Title', props.title);
      formData.append('Content', props.desc);
      for (let i = 0; i < files.length; i++) {
        formData.append("Images", files[i]);
      }

      try {
        await axiosRequest.post('Post/add-post', formData)
      } catch (error) {
        console.log(error)
      }

      setCntModal(1);
      setCreateModal(false);
      setProps({ title: "", desc: "" });
    }
    else {
      alert("Please fill all fields!");
    }
  }


  return <>
    {backModal && <div style={{ backgroundColor: "rgba(0, 0, 0, 0.575)" }} className="fixed h-[100vh] top-0 z-50 items-center w-[100%]">
      <div className="bg-white m-auto text-center mt-[350px] h-[190px] w-[450px] rounded-xl">
        <h2 className="pt-[20px] font-bold">Отменить публикацию?</h2>
        <p className="mt-[10px] text-gray-500">Если вы выйдете, изменения не будут сохранены.</p>
        <button onClick={() => { setBackModal(false), setCntModal(1) }} className="w-[100%] mt-[20px] border-t-[1px] h-[45px] text-[red]">Удалить</button>
        <button onClick={() => setBackModal(false)} className="w-[100%] border-t-[1px] h-[40px]">Отмена</button>
      </div>
    </div>}

    {createModal && <>
      {cntModal === 1 && (
        <div style={{ backgroundColor: "rgba(0, 0, 0, 0.575)" }} className="fixed m-0 h-[100vh] z-40 top-0 items-center w-[100vw]">
          <svg onClick={() => dispatch(setCreateModal(false))} xmlns="http://www.w3.org/2000/svg" color="white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x ml-[96%] mt-[20px]"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          <div className="modal bg-white m-auto mt-[100px] h-[75vh] w-[680px] rounded-xl">
            <h2 className="text-center pt-[10px] text-lg border-b-[1px] border-gray-300 pb-[10px] font-bold">Создание публикации</h2>
            <div className="flex justify-center items-center">
              <div className="text-center mt-[250px] leading-[60px]">
                <svg aria-label="Значок, соответствующий медиафайлам, например изображениям или видео" className="x1lliihq x1n2onr6 x5n08af m-auto" fill="currentColor" height="77" role="img" viewBox="0 0 97.6 77.3" width="96">
                  <path d="M16.3 24h.3c2.8-.2 4.9-2.6 4.8-5.4-.2-2.8-2.6-4.9-5.4-4.8s-4.9 2.6-4.8 5.4c.1 2.7 2.4 4.8 5.1 4.8zm-2.4-7.2c.5-.6 1.3-1 2.1-1h.2c1.7 0 3.1 1.4 3.1 3.1 0 1.7-1.4 3.1-3.1 3.1-1.7 0-3.1-1.4-3.1-3.1 0-.8.3-1.5.8-2.1z" fill="currentColor"></path>
                  <path d="M84.7 18.4 58 16.9l-.2-3c-.3-5.7-5.2-10.1-11-9.8L12.9 6c-5.7.3-10.1 5.3-9.8 11L5 51v.8c.7 5.2 5.1 9.1 10.3 9.1h.6l21.7-1.2v.6c-.3 5.7 4 10.7 9.8 11l34 2h.6c5.5 0 10.1-4.3 10.4-9.8l2-34c.4-5.8-4-10.7-9.7-11.1zM7.2 10.8C8.7 9.1 10.8 8.1 13 8l34-1.9c4.6-.3 8.6 3.3 8.9 7.9l.2 2.8-5.3-.3c-5.7-.3-10.7 4-11 9.8l-.6 9.5-9.5 10.7c-.2.3-.6.4-1 .5-.4 0-.7-.1-1-.4l-7.8-7c-1.4-1.3-3.5-1.1-4.8.3L7 49 5.2 17c-.2-2.3.6-4.5 2-6.2zm8.7 48c-4.3.2-8.1-2.8-8.8-7.1l9.4-10.5c.2-.3.6-.4 1-.5.4 0 .7.1 1 .4l7.8 7c.7.6 1.6.9 2.5.9.9 0 1.7-.5 2.3-1.1l7.8-8.8-1.1 18.6-21.9 1.1zm76.5-29.5-2 34c-.3 4.6-4.3 8.2-8.9 7.9l-34-2c-4.6-.3-8.2-4.3-7.9-8.9l2-34c.3-4.4 3.9-7.9 8.4-7.9h.5l34 2c4.7.3 8.2 4.3 7.9 8.9z" fill="currentColor"></path>
                  <path d="M78.2 41.6 61.3 30.5c-2.1-1.4-4.9-.8-6.2 1.3-.4.7-.7 1.4-.7 2.2l-1.2 20.1c-.1 2.5 1.7 4.6 4.2 4.8h.3c.7 0 1.4-.2 2-.5l18-9c2.2-1.1 3.1-3.8 2-6-.4-.7-.9-1.3-1.5-1.8zm-1.4 6-18 9c-.4.2-.8.3-1.3.3-.4 0-.9-.2-1.2-.4-.7-.5-1.2-1.3-1.1-2.2l1.2-20.1c.1-.9.6-1.7 1.4-2.1.8-.4 1.7-.3 2.5.1L77 43.3c1.2.8 1.5 2.3.7 3.4-.2.4-.5.7-.9.9z" fill="currentColor"></path>
                </svg>
                <h2 className="mt-[20px] text-xl">Перетащите сюда фото и видео</h2>
                <input
                  multiple
                  ref={filesRef}
                  onChange={handleFileChange}
                  type="file"
                  id="file-upload"
                  className="hidden"
                />
                <button className="bg-blue-500 text-white pl-[80px] pr-[80px] rounded-lg mt-[20px] pt-[10px] pb-[10px] text-sm hover:bg-blue-600 transition" onClick={() => filesRef.current.click()}>
                  Выбрать файл
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {cntModal === 2 && (
        <div style={{ backgroundColor: "rgba(0, 0, 0, 0.575)" }} className="fixed h-[100vh] z-40 top-0 items-center w-[100%]">
          <svg onClick={() => dispatch(setCreateModal(false))} xmlns="http://www.w3.org/2000/svg" color="white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x ml-[96%] mt-[20px]"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          <div className="bg-white m-auto mt-[100px] h-[75vh] w-[680px] rounded-xl">
            <div className="modal flex items-center w-[100%] h-[40px] justify-between border-gray-300 border-b-[1px]">
              <svg onClick={() => setBackModal(true)} aria-label="Назад" color="black" className=" ml-[20px] x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="2.909" x2="22.001" y1="12.004" y2="12.004"></line>
                <polyline fill="none" points="9.276 4.726 2.001 12.004 9.276 19.274" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polyline>
              </svg>
              <h2 className="text-center pt-[10px] text-lg   pb-[10px] font-bold">Обрезать</h2>
              <button className="mr-[20px] text-blue-600" onClick={() => setCntModal(3)}>Далее</button>
            </div>
            {img && img instanceof File && (
              <div>
                <img
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  className="image-preview w-[100%]"
                  style={{ filter: 'grayscale(50%)' }}
                />
              </div>
            )}
          </div>
        </div>
      )}
      {cntModal === 3 && (
        <div style={{ backgroundColor: "rgba(0, 0, 0, 0.575)" }} className="fixed h-[100vh] top-0 z-40 items-center w-[100%]">
          <svg onClick={() => { dispatch(setCreateModal(false)), setCntModal(1) }} xmlns="http://www.w3.org/2000/svg" color="white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x ml-[96%] mt-[20px]"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          <div className="bg-white m-auto mt-[100px] h-[75vh] w-[1000px] rounded-xl">
            <div className="flex modal items-center w-[100%] justify-between border-gray-300 border-b-[1px]">
              <svg onClick={() => setCntModal(2)} aria-label="Назад" color="black" className=" ml-[20px] x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="2.909" x2="22.001" y1="12.004" y2="12.004"></line>
                <polyline fill="none" points="9.276 4.726 2.001 12.004 9.276 19.274" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polyline>
              </svg>
              <h2 className="text-center pt-[10px] text-lg ml-[40px]  pb-[10px] font-bold">Создание публикации</h2>
              <button onClick={() => {
                addMyPost(),
                  setCntModal(1),
                  dispatch(setCreateModal(false))
              }} className="mr-[20px] text-blue-600">Поделиться</button>
            </div>
            <div className="flex h-[93%]">
              {img && img instanceof File && (
                <div>
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="image-preview border-r-[2px] h-[100%] w-[100%]"
                    style={{ filter: 'grayscale(50%)' }}
                  />
                </div>
              )}
              <div style={{ maxHeight: '74vh' }} className="overflow-y-scroll overflow-x-hidden w-[320px]" >

                <textarea
                  className="w-[98%] ml-[1%] outline-none mt-[20px]"
                  value={props.title}
                  onChange={(e) =>
                    setProps({ ...props, title: e.target.value })
                  }
                  placeholder="Введите заголовок"
                />
                <textarea
                  className="w-[98%] outline-none ml-[1%] mt-[20px]"
                  value={props.desc}
                  onChange={(e) =>
                    setProps({ ...props, desc: e.target.value })
                  }
                  placeholder="Введите описание"
                />
                <div className="flex justify-between items-center mt-[20px]" onClick={() => setRotate(!rotate)}>
                  <h1 style={rotate ? { fontWeight: "bold" } : {}} className="ml-[20px]">Где поделиться:</h1>
                  <svg style={rotate ? { rotate: "180deg" } : {}} aria-label="Значок стрелка вверх" className="mr-[20px] x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16">
                    <path d="M21 17.502a.997.997 0 0 1-.707-.293L12 8.913l-8.293 8.296a1 1 0 1 1-1.414-1.414l9-9.004a1.03 1.03 0 0 1 1.414 0l9 9.004A1 1 0 0 1 21 17.502Z"></path>
                  </svg>
                </div>
                {rotate && <div className="flex mt-[20px] items-center">
                  <img className="w-[30px] ml-[20px] rounded-full h-[30px] xz74otr x14yjl9h xudhj91 x18nykt9 xww2gxu xc9qbxq x14qfxbe" src="" alt="" />
                  <h2 className="text-sm ml-[10px]">usmonwo03 <br /> <span>Thread . Общедоступный</span></h2>
                  <button className="ml-[40px]">heloo</button>
                </div>}
                <div className="flex justify-between items-center mt-[20px]" onClick={() => setRotate1(!rotate1)}>
                  <h1 style={rotate1 ? { fontWeight: "bold" } : {}} className="ml-[20px]">Специальные возможности</h1>
                  <svg style={rotate1 ? { rotate: "180deg" } : {}} aria-label="Значок стрелка вверх" className="mr-[20px] x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16">
                    <path d="M21 17.502a.997.997 0 0 1-.707-.293L12 8.913l-8.293 8.296a1 1 0 1 1-1.414-1.414l9-9.004a1.03 1.03 0 0 1 1.414 0l9 9.004A1 1 0 0 1 21 17.502Z"></path>
                  </svg>
                </div>
                {rotate1 && <div className=" w-[300px] mt-[20px] items-center">
                  <p className="ml-[20px] mb-[20px] text-gray-400 text-sm">Альтернативный текст описывает ваши фото для людей с нарушениями зрения. Он может быть создан автоматически или вы можете написать собственный.
                  </p>
                  <textarea className="outline-none ml-[15px] w-[260px]" name="" id=""></textarea>
                </div>}
                <div className="flex justify-between items-center mt-[20px]" onClick={() => setRotate2(!rotate2)}>
                  <h1 style={rotate2 ? { fontWeight: "bold" } : {}} className="ml-[20px]">Расширенные настройки</h1>
                  <svg style={rotate2 ? { rotate: "180deg" } : {}} aria-label="Значок стрелка вверх" className="mr-[20px] x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16">
                    <path d="M21 17.502a.997.997 0 0 1-.707-.293L12 8.913l-8.293 8.296a1 1 0 1 1-1.414-1.414l9-9.004a1.03 1.03 0 0 1 1.414 0l9 9.004A1 1 0 0 1 21 17.502Z"></path>
                  </svg>
                </div>
                {rotate2 && <div className="mt-[20px] w-[315px] items-center">
                  <div className="ml-[20px]">
                    <h2 className="text-sm">Скрывать число отметок "Нравится" и просмотров этой публикации</h2>
                  </div>
                  <p className="ml-[20px] mr-[20px] text-xs text-gray-400">Только вы будете видеть общее число отметок "Нравится" и просмотров этой публикации. Вы можете изменить эту настройку позже. Для этого нажмите на значок ··· вверху публикации. Чтобы скрыть число отметок "Нравится" в публикациях других людей, перейдите в настройки своего аккаунта. Подробнее</p>
                  <div className="ml-[20px] mt-[20px] flex">
                    <h2 className="text-sm">Выключить комментарии</h2>
                  </div>
                  <p className="ml-[20px] mr-[20px] text-xs text-gray-400">Вы сможете изменить это позже в меню "···" в верхней части вашей публикации.</p>
                  <div className="ml-[20px] mt-[20px] flex">
                    <h2 className="text-sm">Автоматически публиковать в Threads</h2>
                  </div>
                  <p className="ml-[20px] mr-[20px] text-xs text-gray-400">Всегда делиться публикациями в Threads. Аудиторию можно изменить в настройках Threads. Подробнее</p>
                </div>}
              </div>
            </div>
          </div>
        </div>
      )}
    </>}


    <Popover open={modalDrop}>
      <PopoverTrigger onClick={() => setIsOpen(false)} className="flex items-center w-[230px] h-[45px] hover:bg-gray-100 rounded-[4px] hover:transition-all" asChild>
        <Link href='/'>
          <div style={isOpen ? { marginLeft: "9%" } : {}} className="flex items-center w-[95%] ml-[8%] gap-[25px]" >
            <SquarePlus />
            {isOpen ? "" : <span className="text-lg">Create</span>}
          </div>
        </Link> 
      </PopoverTrigger>
      {/* <PopoverTrigger onClick={() => setIsOpen(false)} className="flex items-center w-[230px] h-[45px] hover:bg-[#80808030] rounded-md hover:transition-all cursor-pointer" asChild>
        <div className="flex items-center w-[95%] gap-[25px] pl-[18px]">
          <SquarePlus />
          {<span className="text-lg">Create</span>}
        </div>
      </PopoverTrigger> */}
      <PopoverContent className="w-[280px] z-10 bg-white rounded-sm border shadow-lg ml-[50px] h-[110px]">
        <div onClick={() => { dispatch(setCreateModal(true)), dispatch(setDropModal(false)) }} className="flex justify-evenly pt-[15px] pb-[13px] items-center hover:bg-gray-100 text-black">
          <p style={{ fontSize: "17px" }}>Публикация</p>
          <svg aria-label="Публикация" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
            <path d="m18.509 14.757-4.285-2.474a.857.857 0 0 0-1.286.743v4.948a.857.857 0 0 0 1.286.742l4.285-2.474a.857.857 0 0 0 0-1.485ZM5.225 3.977a1.25 1.25 0 1 0 1.25 1.25 1.25 1.25 0 0 0-1.25-1.25ZM19.5 7.5h-3v-3a4.004 4.004 0 0 0-4-4h-8a4.004 4.004 0 0 0-4 4v8a4.004 4.004 0 0 0 4 4h3v3a4.004 4.004 0 0 0 4 4h8a4.004 4.004 0 0 0 4-4v-8a4.004 4.004 0 0 0-4-4Zm-12 7h-3a1.997 1.997 0 0 1-1.882-1.349l2.607-2.607L7.5 12.819Zm.23-4.28L6.41 8.9a1.679 1.679 0 0 0-2.37 0L2.5 10.44V4.5a2.003 2.003 0 0 1 2-2h8a2.003 2.003 0 0 1 2 2v3h-3a3.992 3.992 0 0 0-3.77 2.72ZM21.5 19.5a2.003 2.003 0 0 1-2 2h-8a2.003 2.003 0 0 1-2-2v-8a2.003 2.003 0 0 1 2-2h8a2.003 2.003 0 0 1 2 2Z"></path>
          </svg>
        </div>

        <div className="flex justify-evenly items-center pt-[15px] pb-[20px] border-t-[1px] w-[100%] border-grey hover:bg-gray-100 text-black">
          <p style={{ fontSize: "17px" }}>Прямой эфир</p>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-radio"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" /><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" /><circle cx="12" cy="12" r="2" /><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" /><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" /></svg>
        </div>
      </PopoverContent>
    </Popover>
  </>
}