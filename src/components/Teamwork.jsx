import P1 from '../identies/1.png'
import P2 from '../identies/2.png'
import P3 from '../identies/3.png'
import P4 from '../identies/4.png'
import P5 from '../identies/5.png'
import P6 from '../identies/6.png'
import P7 from '../identies/7.png'
import P8 from '../identies/8.jpg'

export default function Teamwork() {
    return (
        <div className='container'>
            <h2 className='mt-[200px] text-[48px] font-semibold leading-[58px] text-[#232536] w-[600px]'>Teamwork is the only way we work </h2>
            <p className='mt-6 text-[16px] font-normal leading-[24px] text-[#232536] w-[450px]'>Through True Rich Attended does no end it his mother since real had half every him case in packages enquire we up ecstatic unsatiable.</p>
            <div className='grid grid-cols-4'>
                <img src={P1} alt="" />
                <img src={P2} alt="" />
                <img src={P3} alt="" />
                <img src={P4} alt="" />
                <img src={P5} alt="" />
                <img src={P6} alt="" />
                <img src={P7} alt="" />
                <img src={P8} alt="" />
            </div>
            <div className='h-[333px] bg-[#666DFF] flex justify-between items-center px-16'>
            <h3 className='text-[48px] font-semibold leading-[58px] text-white w-[650px]'>Subscribe our News Letter to get Latest Updates.</h3>
            <input className='bg-white w-[424px] h-16 py-5 px-7.5' type="text" placeholder='Paresh@Pixeto.com' />
            </div>
        </div>
    )
}