"use client";

import axios from "axios";
import { useEffect, useState, useRef } from "react";
import Reel from "./reel";

let token = localStorage.getItem("access_token");

export default function PageReels() {
  let [data, setData] = useState([]);
  let videoRefs = useRef([]);
  let containerRef = useRef(null);
  let currentIndex = useRef(0);
  let isScrolling = useRef(false);
  const [globalMute, setGlobalMute] = useState(true)
 
  useEffect(() => {
      const videos = document.querySelectorAll("video");
      videos.forEach((video) => {
        video.muted = globalMute;
      });
    }, [globalMute]);

    const toggleMute = () => {
      setGlobalMute(!globalMute);
    }

  async function getReels() {
    try {
      let { data } = await axios.get(
        "https://instagram-api.softclub.tj/Post/get-reels?PageNumber=1&PageSize=100000",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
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
    const handleWheel = (event) => {
      if (!containerRef.current || isScrolling.current) return;
      isScrolling.current = true;

      if (event.deltaY > 0 && currentIndex.current < data.length - 1) {
        currentIndex.current += 1;
      } else if (event.deltaY < 0 && currentIndex.current > 0) {
        currentIndex.current -= 1;
      }

      updateScroll();
    };

      const handleKeyDown = (event) => {
        if (!containerRef.current || isScrolling.current) return;
        isScrolling.current = true;

        if (event.key === "ArrowDown" && currentIndex.current < data.length - 1) {
          currentIndex.current += 1
        } else if (event.key === "ArrowUp" && currentIndex.current > 0) {
          currentIndex.current -= 1
        }
        updateScroll()
      }
      const updateScroll = () => {
        if (!containerRef.current) return;

        containerRef.current.style.transition = "transform 0.6s ease-out"
        containerRef.current.style.transform = `translateY(-${currentIndex.current * 100}vh)`

        setTimeout(() => {
          isScrolling.current = false;

          videoRefs.current.forEach((video, index) => {
            if (video) {
              if (index === currentIndex.current) {
                video.play();
              } else {
                video.pause();
                video.currentTime = 0;
              }
            }
          })
        },700)
      }

      window.addEventListener("wheel", handleWheel);
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("wheel", handleWheel);
        window.removeEventListener("keydown", handleKeyDown);
      };
    }, [data]);

    

    return (
      <div className="relative  lg:left-[400px] left-[0px] w-full h-[620px] overflow-hidden">
        <div
          ref={containerRef}
          className="flex flex-col w-[100%] h-[600px] p-[0px] m-[0px] transition-transform duration-500"
        >
          {data.map((e, index) => (
            <div key={e.postId} className="w-full h-[680px] flex justify-center items-center">
              <Reel
                token={token}
                elem={e}
                videoRef={(el) => (videoRefs.current[index] = el)}
                onEnded={() => {
                  if (currentIndex.current < data.length - 1) {
                    currentIndex.current += 1;
                    updateScroll();
                  }
                }}
                toggleMute={toggleMute}
                globalMute={globalMute}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
