import React from 'react'
import { RxCross1 } from "react-icons/rx";


function ToDpPopup({ closePopup }) {
    return (
        <div className='w-full mt-[20px]'>
            <div className='relative mx-auto p-[40px] bg-[#63A361] rounded-[15px] w-fit'>
                <button className="absolute right-[20px] top-[20px] cursor-pointer"
                    onClick={() => closePopup()}
                ><RxCross1 /></button>
                <p className='min-w-[400px] min-h-[300px] bg-white rounded-[15px]'></p>
                <button className='text-semibold text-[18px] px-[20px] py-[10px] text-white cursor-pointer'>save note</button>
            </div>
        </div>
    )
}

export default ToDpPopup