import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  const paste = allPastes.find((p) => p._id === id);

  if (!paste) {
    return <p className="text-red-500">Paste not found</p>;
  }

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between rounded-2xl mt-2">
        <input
          className="p-1 rounded-2xl mt-2 w-[66%] pl-4"
          type="text"
          value={paste.title}
          disabled
        />
      </div>

      <div className="mt-8">
        <textarea
          className="rounded-2xl mt-4 min-w-125 p-4 bg-black text-white"
          value={paste.content}
          disabled
          rows={20}
        />
      </div>
    </div>
  );
};

export default ViewPaste;
