import { addSearchHistory, deleteAllHistory, deleteHistory } from '@/entities/search/api/search';
import Link from 'next/link';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose }) => {

  const [searchQuery, setSearchQuery] = useState("")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  const { searchResults, historygetResult } = useSelector((state) => state.search)
  let { data } = searchResults;

  let users: object[] = [];
  function handleLocal(user: any) {
    dispatch(addSearchHistory(user.userName));
    if (
      !users.some((storedUser: any) => storedUser.userName === user.userName)
    ) {
      users.push(user);
      localStorage.setItem("searchUsers", JSON.stringify(users));
    }
  }

  function handleDeleteUserFromLocal(user: any) {
    const storedUsers = JSON.parse(localStorage.getItem("searchUsers") || "[]");
    const updatedUsers = storedUsers.filter(
      (storedUser: any) => storedUser.userName !== user.userName
    );
    localStorage.setItem("searchUsers", JSON.stringify(updatedUsers));
    users(updatedUsers);
  }

  const dispatch = useDispatch()
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: isOpen ? "80px" : '-450px',
        width: '400px',
        height: '100%',
        backgroundColor: 'white',
        border: "2px solid whiteSmoke",
        borderTopRightRadius: "40px",
        borderBottomRightRadius: "40px",
        borderTop: "0px",
        transition: 'left 0.5s ease-in-out',
        zIndex: 1000,
      }}
    >
      <div>
        <h2 className='text-2xl ml-[20px] mt-[30px] text-black font-bold'>Поисковый запрос</h2>
        <div style={{ backgroundColor: "rgb(238, 238, 238)" }} className='w-[90%] ml-[20px] pl-[10px] mt-[30px] flex items-center rounded-[5px] h-[45px]'>
          <input value={searchQuery} onChange={handleSearchChange} style={{ backgroundColor: "rgb(238, 238, 238)" }} className='w-[90%] h-[90%] outline-none' type="text" placeholder='Search' />
          <button className='mb-[5px]' onClick={onClose} style={{ backgroundColor: 'transparent', width: "5%", border: 'none', color: 'black', fontSize: '20px' }}>
            ×
          </button>
        </div>
        <div style={{ border: "1px solid whiteSmoke" }} className='mt-[30px] mb-[30px] w-[100%]'></div>

        <div className="flex justify-between items-center">
          <h2 className="font-bold  ml-[25px]">Recent Searches:</h2>
          <button className='mr-[20px]' onClick={() => dispatch(deleteAllHistory())}>Clear All</button>
        </div>

        {searchQuery && (
          <div className="overflow-y-auto max-h-[calc(100vh-160px)]  ">
            {data?.length > 0 ? (
              data.map((e) => (
                <Link href={`/profile/${e.id}`} key={e.id}>
                  <div
                    onClick={() => handleLocal(e)}
                    className="w-[100%] flex gap-[10px] items-center justify-between mt-[40px]"
                  >
                    <div className="flex gap-[10px]">
                      <div>
                        <img
                          src={`https://instagram-api.softclub.tj/images/${e.avatar}`}
                          alt={e.userName}
                          className="w-[50px] h-[50px] object-cover rounded-full"
                        />
                      </div>
                      <div>
                        <h1 className="text-[17px]">{e.userName}</h1>
                        <h1>{e.fullName}</h1>
                      </div>
                    </div>
                    <div></div>
                  </div>
                </Link>
              ))
            ) : (
              <p className='text-center text-gray-500 mt-[150px]'>No results found</p>
            )}
          </div>
        )}

        {historygetResult.map((e) => {
          return (
            <div key={e.id} className="flex justify-between mt-[10px]">
              <h1>{e.text}</h1>
              <button onClick={() => dispatch(deleteHistory(e.id))} className="">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          );
        })}

        {users.length > 0 && (
          <div className="mt-5">
            {users.map((e: any) => (
              <div key={e.id} className="mt-[20px] flex justify-between">
                <Link href={`/profile/${e.id}`}>
                  <div className="flex gap-[10px] ">
                    <div>
                      <img
                        className="w-[50px] h-[50px] rounded-full"
                        src={`https://instagram-api.softclub.tj/images/${e.avatar}`}
                        alt=""
                      />
                    </div>
                    <div>
                      <h1 className="text-[18px]">{e.userName}</h1>
                      <h1>{e.fullName}</h1>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => handleDeleteUserFromLocal(e)}
                  className="deleteUserOfLOcalStoryj"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-x"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}


      </div>
    </div>
  );
};

export default Drawer;
