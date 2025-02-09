export default async function PageProfileByName({ params, }: { params: Promise<{ name: string }> }) {
  const user = await params
  console.log(user);
  
  return <div>Page chat by id {user.name}</div>
}