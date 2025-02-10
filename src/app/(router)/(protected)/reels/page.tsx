"use client";

import axios from "axios";
import { useEffect, useState, useRef } from "react";
import Reel from "./reel";

export default function PageReels() {
  let token = localStorage.getItem("access_token");

  let [data, setData] = useState([]);
  let videoRefs = useRef([]);

  async function getReels() {
    try {
      let { data } = await axios.get(
        "https://instagram-api.softclub.tj/Post/get-reels?PageNumber=1&PageSize=100000",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setData(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getReels();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      videoRefs.current.forEach((video) => {
        if (video) {
          const rect = video.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            video.play()
          } else {
            video.pause()
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [])

  return (
    <>
      <div>
        {data.map((e, index) => (
          <div key={e.postId}>
            <Reel elem={e} videoRef={(el) => (videoRefs.current[index] = el)} />
          </div>
        ))}
      </div>
    </>
  );
}
