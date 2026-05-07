import { Link } from 'react-router-dom';
import CareerLogo from '../photo/CareerLogo.png'
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';




export default function Career(){
    return(
        <div className='container flex flex-col justify-center items-center gap-6'>
            <p className='mt-24 font-normal text-[14px] tracking-[3px] text-[#232536]'>CAREER AT FINSWEET</p>
            <h1 className='font-semibold text-[48px] leading-[58px] text-[#232536] w-[624px] text-center'>We hired people who are Always Passionate about what they do</h1>
            <p className='w-[624px] text-center'>Through True Rich Attended does no end it his mother since real had half every him case in packages enquire we up ecstatic unsatiable saw .</p>
            <img className='mt-10' src={CareerLogo} alt="" />
            <p className='mt-20 '>See Our open positions </p>
            <p>👇</p>
            <div className='container bg-[#ECF8F9] p-[78px] grid grid-cols-3 gap-8'>
                <div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div>
                <div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div><div className='card w-[354px] h-[243px] bg-white p-12'>
                    <h5 className='text-[16px] font-semibold'>Full Stack Developer</h5>
                    <p className='mt-4'>Bengaluru · Full Time </p>
                    <p className='pb-12'>$10K - $18K · No equity</p>
                    <Link to='/careerInner' className='text-[#5D5FEF]'>Apply Now <TrendingFlatIcon/></Link>
                </div>
            </div>
        </div>
    )
}