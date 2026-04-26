import { useUser } from "@clerk/react";
import React, { useEffect } from "react";
import { useState } from "react";
// import { dummyPublishedCreationData } from "../assets/assets";
import { Heart } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/react";
import toast from "react-hot-toast";


axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const { getToken } = useAuth();
  const [creations, setCreations] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(false);

  const fetchCreations = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/user/get-published-creations", {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      });
      if(data.success){
        setCreations(data.creations);
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error fetching creations:', error);
    } finally {
      setLoading(false);  
    }
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post(`/api/user/toggle-like-creation`, { id }, {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      });
      if(data.success){
        toast.success(data.message);
        await fetchCreations();
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  }
    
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

  return loading ? (
    <div className="flex justify-center items-center h-full">
      <span className="w-10 h-10 my-1 rounded-full border-3 border-primary border-t-transparent animate-spin"></span>
    </div>
  ) : (
    <div className="flex flex-1 flex-col h-full gap-4 p-6">
      Creations
      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {creations.map((creation, index) => (
            <div key={index} className="relative group">
              {creation.type === 'image' && creation.content.startsWith('http') ? (
                <img
                  src={creation.content}
                  alt=""
                  className="w-full h-64 object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm p-4">
                  {creation.type}: {creation.prompt}
                </div>
              )}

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
                      <p>{(creation.likes || []).length}</p>
                      <Heart
                        onClick={() => imageLikeToggle(creation.id)}
                        className={`w-5 h-5 cursor-pointer ${
                          user && (creation.likes || []).includes(user.id)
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
  )
};

export default Community;
