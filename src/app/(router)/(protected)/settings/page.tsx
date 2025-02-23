'use client'

import { Dialog } from "@radix-ui/react-dialog";
import axios from "axios";
import { useEffect, useState } from "react";

export interface User {
  userName?: string;
  image?: string;
  dateUpdated?: string;
  gender?: string;
  postCount?: number;
  subscribersCount?: number;
  subscriptionsCount?: number;
  about?: string;
  dob?: string;
  firstName?: string;
  lastName?: string;
  locationId?: number;
  occupation?: string;
}

export const token = localStorage.getItem('access_token')

export default function PageEditProfile(){

  const [user,setUser] = useState<User>({})
  const [imgMod,setImgMod] = useState(false)
  const [image,setImage] = useState('')

  async function getProfile() {
    try {
        let {data} = await axios.get(`https://instagram-api.softclub.tj/UserProfile/get-my-profile`,{
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        setUser(data.data)
    } catch (error) {
        console.error(error);
    }
  }
  useEffect(()=>{
      getProfile()
  },[])

  async function delImg() {
    try {
      await axios.delete('https://instagram-api.softclub.tj/UserProfile/delete-user-image-profile',{
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setImgMod(false)
      getProfile()
    } catch (error) {
      console.error(error);
    }
  }

  async function editImg(form:any) {
    try {
      await axios.put('https://instagram-api.softclub.tj/UserProfile/update-user-image-profile', form, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      getProfile()
    } catch (error) {
      console.error(error);
    }
  }

  const handleSubmit = () => {
    if (!image) {
      console.error("No image selected");
      return;
    }

    const form = new FormData();
    form.append("imageFile", image);
    editImg(form)
    setImgMod(false)
  };
 
  const handleEdit = (ev:any) => {
    const file = ev.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Редактировать профиль</h1>
        <div className="w-[620px] h-[90px] bg-[#80808097] rounded-2xl p-[20px] flex justify-between items-center">
          <div className="flex items-center gap-[20px]">
            <img src={`https://instagram-api.softclub.tj/images/${user.image}`} alt="Img" className="w-[50px] h-[50px] rounded-full bg-[aqua]"/>
            <div>
              <h4 className="font-bold">{user.userName}</h4>
              <p className="font-light">{user.userName}</p>
            </div>
          </div>
          <button onClick={()=>setImgMod(true)} className="w-[140px] h-[34px] rounded-lg bg-blue-500 font-[500] text-white">Change photo</button>
        </div>
        <h2 className="font-bold mb-[-20px]">Сайт</h2>
        <div>
          <input type="text" placeholder="Сайт" className="w-full h-[50px] rounded-2xl bg-[#80808097] pl-[20px]"/>
          <p className="font-light text-[13px]">
            Изменить ссылки можно только в мобильной версии. Перейдите в приложение Instagram и коснитесь <br /> 
            "Редактировать профиль".
          </p>
        </div>
        <h2 className="font-bold mb-[-20px]">О себе</h2>
        <input type="text" placeholder="О себе" className="w-full h-[70px] rounded-2xl pl-[20px] pb-[20px] border bg-transparent"/>
        <h2 className="font-bold mb-[-20px]">Пол</h2>
        <div>
          <select value={user.gender} className="w-full h-[60px] rounded-2xl pl-[20px] border bg-transparent">
            <option className="text-black" value="Male">Man</option>
            <option className="text-black" value="Female">Woman</option>
          </select>
          <p className="font-light text-[13px]">Эта информация не будет показываться в вашем общедоступном профиле.</p>
        </div>
        <h2 className="font-bold mb-[-20px]">Показывать рекомендации аккаунтов в профилях</h2>
        <div className="h-[100px] rounded-2xl p-[20px] border flex justify-between items-center">
          <div>
            <h3 className="font-medium">Показывать рекомендации аккаунтов в профилях</h3>
            <p className="font-light text-[13px] leading-[15px]">Выберите, если хотите, чтобы люди могли видеть похожие рекомендуемые аккаунты в <br /> 
            вашем профиле, а ваш аккаунт можно было рекомендовать в других профилях.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
              <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
            </div>
          </label>
        </div>
        <p className="font-light text-[13px] leading-[15px]">Некоторые данные в профиле, такие как имя, биография и ссылки, 
          видны всем. <a href="https://help.instagram.com/" target="_blank" className="font-medium">Посмотреть, какая <br /> информация профиля открыта</a>
        </p>
        <div className="flex justify-end">
          <button className="w-[250px] h-[45px] rounded-lg bg-blue-500 font-medium text-white">Отправить</button>
        </div>
      </div>
      {
        imgMod && <Dialog>
          <div className="w-full h-full bg-[#00000050] fixed top-0 left-0 z-[20] flex justify-center items-center transition-all">
            <div className="w-[400px] h-[225px] rounded-2xl bg-[#3f3c3c] flex flex-col justify-center items-center">
              <div className="relative w-full h-[31%] border-b border-gray-500 flex justify-center items-center">
                <h2 className="text-[20px]">Изменить фото профиля</h2>
                <input onChange={handleEdit} type="file" className="absolute w-full h-full opacity-0 cursor-pointer"/>
              </div>
              <button onClick={()=>handleSubmit()} className="w-full h-[23%] border-b border-gray-500 text-[14px] font-semibold text-blue-500">Загрузить фото</button>
              <button onClick={()=>delImg()} className="w-full h-[23%] border-b border-gray-500 text-[14px] font-semibold text-red-500">Удалить текущее фото</button>
              <button onClick={()=>setImgMod(false)} className="w-full h-[23%] text-[14px] font-semibold">Отмена</button>
            </div>
          </div>
        </Dialog>
      }
    </div>
  )
}
