'use client'
import { getToken } from "@/shared/utils/token";

export default async function PageProfileByName({ params }: { params: Promise<{ id:string }> }) {
  const myId = getToken().sid
  // async function getProfile() {
  //   if(){}
  // }
  
  const user = await params
  
  return <div>Page chat by id {user.id}</div>
}