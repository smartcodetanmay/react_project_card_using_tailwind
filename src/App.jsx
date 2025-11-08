import { useState, useEffect } from "react";

const urlData = [
  {
    label: "Illustration",
    value: "illustration",
    url: "https://api.dicebear.com/7.x/avataaars/svg?seed=",
  },
  {
    label: "Cartoon",
    value: "cartoon",
    url: "https://api.dicebear.com/7.x/adventurer/svg?seed=",
  },
  {
    label: "Sketchy",
    value: "sketchy",
    url: "https://api.dicebear.com/7.x/croodles/svg?seed=",
  },
  {
    label: "Robots",
    value: "robots",
    url: "https://api.dicebear.com/7.x/bottts/svg?seed=",
  },
  {
    label: "Art",
    value: "art",
    url: "https://api.dicebear.com/7.x/pixel-art/svg?seed=",
  },
  {
    label: "Male",
    value: "male",
    url: "https://randomuser.me/api/portraits/men/",
  },
  {
    label: "Female",
    value: "female",
    url: "https://randomuser.me/api/portraits/women/",
  }
];

const App = () => {
  const [option, setOption] = useState("male");
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("radamuser");

  const selected = urlData.find(item => item.value === option);
  useEffect(() => {
    if (!selected) return;

    if (selected.url.includes("Tanmay")) {
   
      setImageUrl(`${selected.url}${10}.jpg`);
    } else {
    
      setImageUrl(`${selected.url}${name || "avtar"}`);
    }
  }, [option, name]);  
  return (
  <div className='h-screen bg-slate-900 flex items-center justify-center'>
      <div className='h-[500px] w-[500px] bg-amber-500/50 rounded-xl p-10 space-y-4'>

        <div className='flex flex-col items-center gap-2.5'>
       
          <img 
            src={imageUrl}
            alt="" 
            className='h-32 w-32 rounded-full border-4 border-black object-cover'
          />

          <div className='w-full flex flex-col items-center'>
            <h1 className="text-3xl font-bold">Avatar Generator</h1>
            <p className='font-semibold'>Generate unlimited Avatars for your website</p>
          </div>
        </div>

        <div className='w-full flex flex-col items-center gap-4'>
          <select 
            className='w-full p-2 rounded bg-rose-300' 
            value={option}
            onChange={(e) => setOption(e.target.value)}
          >
            {urlData.map((item, index) => (
              <option key={index} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <input 
            type="text" 
            placeholder="Enter Your Name" 
            className='w-full p-2 bg-slate-700 rounded'
            value={name}
            onChange={(e)=> setName(e.target.value)}
          />
        </div>

        <div className='flex gap-2'>
          <button className='bg-cyan-500 p-3 rounded-xl flex-1 hover:scale-105 transition-transform'>Change</button>
          <button className='bg-cyan-500 p-3 rounded-xl flex-1 hover:scale-105 transition-transform'>Download</button>
          <button className='bg-cyan-500 p-3 rounded-xl flex-1 hover:scale-105 transition-transform'>Copy</button>
        </div>

      </div>
    </div>
  );
};

export default App;
