import Logo from '../photo/Logo.png'
import Hero1 from '../photo/Image1.png'
import Hero2 from '../photo/Image2.png'
import LogoBar from '../photo/LogoBar.png'
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';


export default function Header() {
    return (
        <div>
            <div className='bg-[#232536] w-400 h-20 mx-auto flex justify-between items-center'>
            <div className='container flex justify-between items-center'>
                <img src={Logo} alt="" />
                <nav className='text-[16px] font-medium leading-[24px] text-white flex gap-8 justify-between items-center'>
                    <ul className='text-[16px] font-medium leading-[24px] text-white flex gap-8 justify-between items-center'>
                        <li>Company</li>
                        <li>Career</li>
                        <li>Blog</li>
                        <li>Contact Us</li>
                    </ul>
                    <button className='text-[#FFD3AF]'>Clone Project  <TrendingFlatIcon /></button>
                </nav>
            </div>
        </div>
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
        </div>
    )
}