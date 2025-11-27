import { useState } from 'react'
import ToDpPopup from './ToDpPopup'

function Homepage() {
  const [addNotePopup, setAddNotePopup] = useState(false);

  return (
    <div className='bg-[#A7C1A8] h-screen min-w-screen'>
      <h1 className='text-[#000000] text-5xl font-bold pt-[20px]'>Todoer</h1>

      <div className='absolute left-[50%] translate-x-[-50%] bottom-[85px] shadow-lg hover:scale-[1.05] transition-all duration-300'>
        <button className='px-[40px] py-[15px] bg-[#63A361] rounded-[15px] cursor-pointer'
          onClick={() => setAddNotePopup(true)}
        >
          <p className='font-semibold text-xl'>Add Note</p>
        </button>
      </div>

      {addNotePopup && <ToDpPopup closePopup={() => setAddNotePopup(false)} />}
    </div>
  )
}

export default Homepage;