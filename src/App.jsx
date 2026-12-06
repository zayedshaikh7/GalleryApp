import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'
import './App.css'
import Card from './component/Card.jsx'
function App() {
  const [user, setuser] = useState([])
  const [index,setindex]=useState(1)
 
  async function getData(idx){
  const res=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
  setuser(res.data);
  }
   useEffect(function(){
    getData()
  },[index])

  function next (){
  setindex(index+1)
  setuser([])
  }
   function prev (){
    if(index>1){ 
  setindex(index-1)
  setuser([])

}
  
  }
  let printdata=<h2 className='text-grey-300 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 '>Loading....</h2>;
  if(user.length>0){
    printdata=user.map((elem,idx)=>{
      return <div>
        <Card elem={elem}/>
      </div>
     
    })
  }
   
  return (
    <div className='p-7 bg-black '>
    
    <div  className=' pl-10 flex flex-wrap gap-4 text-white '>{printdata}</div>
    <div className='flex justify-center gap-3 mt-5 '>
      <button onClick={prev} className='bg-green-400 rounded font-bold hover:bg-green-500 px-4 py-1.5 cursor-pointer active:scale-95  ' >prev</button>
      <h3 className='text-white font-semibold px-5'>Page-{index}</h3>
    <button onClick={next} className='bg-green-400 rounded font-bold hover:bg-green-500 px-4 py-1.5 cursor-pointer active:scale-95'>next </button>
    </div>
    
    </div>
  )
}

export default App
