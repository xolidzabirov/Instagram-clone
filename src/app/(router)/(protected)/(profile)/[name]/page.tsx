import { getToken } from "@/shared/utils/token";

export default async function PageProfileByName({ params }: { params: Promise<{ name:string }> }) {
  const myId = getToken().sid
  console.log(myId);
  
  const user = await params
  console.log(user);
  
  return <div>Page chat by id {user.name}</div>
}