import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ViewFollowersFollowing = () => {
  const { option } = useParams(); 
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOption = async () => {
    try {
      const res = await axios.get(`http://localhost:5555/profile/get/${option}`, {
        withCredentials: true,
      });
      console.log("Fetched:", res.data);
      setList(res.data[option]); 
      setLoading(false);
    } catch (err) {
      console.log("Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOption();
  }, [option]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-xl mx-auto mt-8 px-4">
      <h1 className="text-2xl font-bold text-black capitalize mb-4">{option}</h1>

      {!Array.isArray(list) || list.length === 0 ? (
        <p className="text-gray-500">No {option} found.</p>
      ) : (
        <div className="space-y-4">
          {list.map((person) => (
            <div
              key={person._id}
              className="flex items-center gap-4 p-4 bg-white shadow-md rounded-2xl hover:shadow-lg transition"
            >
              <img
                src={person.photourl}
                alt="profile"
                className="w-14 h-14 rounded-full object-cover border"
              />
              <div>
                <h2 className="text-lg font-semibold text-black">
                  {person.firstName} {person.lastName}
                </h2>
                <p className="text-sm text-gray-600">{person.bio}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewFollowersFollowing;
