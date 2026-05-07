import { Link } from 'react-router-dom'
import P1 from '../identies/1.png'
import P2 from '../identies/2.png'
import P3 from '../identies/3.png'
import P4 from '../identies/4.png'
import P5 from '../identies/5.png'
import P6 from '../identies/6.png'
import P7 from '../identies/7.png'
import P8 from '../identies/8.jpg'
import Hero1 from '../photo/Image1.png'
import Hero2 from '../photo/Image2.png'
import LogoBar from '../photo/LogoBar.png'

export default function Teamwork() {
    return (
        <div className='container'>
            <div className='container'>
                <h1 className='mt-[188px] text-[48px] font-semibold leading-[58px] text-[#232536] w-[664px]'>Award-winning Company seen and used by millions around the world.</h1>
                <p className='mt-6 text-[16px] font-normal leading-[24px] text-[#232536] w-[640px]'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The Maker is a decentralized. </p>
                <div className='flex gap-3 mt-16'>
                    <img src={Hero1} alt="" />
                    <img src={Hero2} alt="" />
                    <img src={Hero1} alt="" />
                </div>
                <img className='bg-[#FAFAFC] mt-25' src={LogoBar} alt="" />
            </div>
            <h2 className='mt-[200px] text-[48px] font-semibold leading-[58px] text-[#232536] w-[600px]'>Teamwork is the only way we work </h2>
            <p className='mt-6 text-[16px] font-normal leading-[24px] text-[#232536] w-[450px]'>Through True Rich Attended does no end it his mother since real had half every him case in packages enquire we up ecstatic unsatiable.</p>
            <div className='grid grid-cols-4 mt-10'>
                <Link className='relative group' to="/person1">
                    <img className='w-full' src={P1} alt="" />
                    <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Rakitic</h3>
                </Link>
                <Link className='relative group' to="/person2"><img src={P2} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Chuameni</h3></Link>
                <Link className='relative group' to="/person3"><img src={P3} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Ilon Mask</h3></Link>
                <Link className='relative group' to="/person4"><img src={P4} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Mateo Cunya</h3></Link>
                <Link className='relative group' to="/person5"><img src={P5} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Jud Bellingem</h3></Link>
                <Link className='relative group' to="/person6"><img src={P6} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Amir Khan</h3></Link>
                <Link className='relative group' to="/person7"><img src={P7} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Andrew Garlfild</h3></Link>
                <Link className='relative group' to="/person8"><img src={P8} alt="" />
                <div className='absolute inset-0 bg-gray-700/70 opacity-0 group-hover:opacity-100 transition duration-300'></div>
                    <h3 className='absolute inset-0 flex justify-center items-center text-white text-2xl font-black opacity-0 group-hover:opacity-100 transition duration-300'>Alvares</h3></Link>

            </div>
            <div className='h-[333px] bg-[#666DFF] flex justify-between items-center px-16'>
                <h3 className='text-[48px] font-semibold leading-[58px] text-white w-[650px]'>Subscribe our News Letter to get Latest Updates.</h3>
                <input className='bg-white w-[424px] h-16 py-5 px-7.5' type="text" placeholder='Paresh@Pixeto.com' />
            </div>
        </div>
    )
}