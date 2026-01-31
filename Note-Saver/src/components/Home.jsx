import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useDispatch, useSelector } from "react-redux";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchparams, setsearchParams] = useSearchParams();
  const pasteId = searchparams.get("pasteId");
  const dispatch= useDispatch();
  const allPastes=useSelector((state)=>state.paste.pastes);


useEffect(() => {
  if (pasteId) {
    const paste = allPastes.find((p) => p._id === pasteId);

    if (paste) {
      setTitle(paste.title);
      setValue(paste.content);
    }
  }
}, [pasteId, allPastes]);



  function creatPaste() {
    const paste ={
      title:title,
      content: value,
      _id:pasteId ||
        Date.now().toString(36),
      createdAt:new Date().toISOString(),
    }

    if(pasteId){
      dispatch(updateToPastes(paste));
    }else{
      dispatch(addToPastes(paste));
    }
    setTitle('');
    setValue('');
    setsearchParams({});
  }

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between rounded-2xl mt-2 ">
        <input
          className="p-1 rounded-2xl mt-2 w-[66%] pl-4 "
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={creatPaste} className="p-2 rounded-2xl mt-1 bg-black ">
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>
      <div className="mt-8">
        <textarea
          className="rounded-2xl mt-4 min-w-125 p-4 bg-black text-white"
          value={value}
          placeholder="enter content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
