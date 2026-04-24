import { useUser } from "@clerk/react";
import React, { useEffect } from "react";
import { useState } from "react";
import { dummyPublishedCreationData } from "../assets/assets";
import { Heart } from "lucide-react";

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();

  const fetchCreations = async () => {
    setCreations(dummyPublishedCreationData);
  };

  // useEffect(() => {
  //   if (user) {
  //     fetchCreations();
  //   }
  // }, [user]);

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      await fetchCreations();
    };

    loadData();
  }, [user]);

  return (
    <div className="flex flex-1 flex-col h-full gap-4 p-6">
      Creations
      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {creations.map((creation, index) => (
            <div key={index} className="relative group">
              <img
                src={creation.content}
                alt=""
                className="w-full h-64 object-cover rounded-lg"
              />

              <div
                className="absolute inset-0 rounded-lg 
opacity-0 group-hover:opacity-100 
bg-linear-to-b from-transparent to-black/80 
transition-all duration-300"
              >
                {/* Bottom container */}
                <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                  <div className="flex justify-between items-end gap-2">
                    {/* Prompt */}
                    <p className="text-sm mb-1">{creation.prompt}</p>

                    {/* Likes */}
                    <div className="flex justify-end items-center gap-1">
                      <p>{creation.likes.length}</p>
                      <Heart
                        className={`w-5 h-5 cursor-pointer ${
                          user && creation.likes.includes(user.id)
                            ? "fill-red-500 text-red-600"
                            : "text-white"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
