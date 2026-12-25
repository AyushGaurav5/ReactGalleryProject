import React, { useEffect, useState } from "react";
import axios from "axios";
function App() {
  const [userData,setUserData] = useState([]);
  const [index,setIndex] = useState(1);

  const getData = async()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`);
    console.log(response);
    setUserData(response.data);
  }

  useEffect(function(){
    getData();
  }
  ,[index])
  
  let printUserData = <h3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">Loading...</h3>;
  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return (
        <div key={idx}>
          <a href={elem.url}>
          <div className="h-44 w-40">
            <img className="h-full w-full object-cover rounded-xl overflow-hidden" src={elem.download_url} alt="" />
          </div>
          </a>
          <h2>{elem.author}</h2>
        </div>
      )
    })
  }
  return (
    <>
      <div className="bg-black h-screen overflow-auto p-4 text-white">
        
        <div className="flex flex-wrap gap-5">
          {printUserData}
        </div>
        <div className="flex justify-center gap-6 items-center p-4">
          <button style={{opacity : index===1 ? 0.6 : 1}} onClick={()=>{
            if(index>1){
              setIndex(index-1);
              setUserData([])
            }
          }} className="bg-amber-500 cursor-pointer active:scale-95 text-sm text-black px-4 py-2 rounded font-semibold">Prev</button>
          <h4>Page {index}</h4>
          <button onClick={()=>{
            setIndex(index+1);
            setUserData([])
          }} className="bg-amber-500 cursor-pointer active:scale-95 text-sm text-black px-4 py-2 rounded font-semibold">Next</button>
        </div>
      </div>
      
    </>
  )
}

export default App
