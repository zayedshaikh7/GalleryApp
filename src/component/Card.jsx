import React from 'react'

const Card = (props) => {
  return (
   <a href={props.elem.url}>
        <div className='hover:-translate-y-1 transition-all duration-100'>
         <div className='h-40 w-46 bg-black overflow-hidden '>
        <img className='h-full w-full object-cover' src={props.elem.download_url} alt={props.elem.author} loading="lazy"
          decoding="async" />
        </div>
        <h3 className=' w-46 font-semibold text-lg flex justify-center bg-gray-300 py-1 mt-1 text-black'>{props.elem.author}</h3>
      </div>
      </a>
  )
}

export default Card
