import React from "react";

export default function ImageUser({avatar='/userdefultpic.png', naem='User Avatar', className=''}){
    return(
        <img src={avatar} alt={name}
        className={`rounded-full object-cover border-2 border-yellow-500 ${className}`}
        onError={(e)=>{e.target.src='/userdefultpic.png';}} />
    )
}

