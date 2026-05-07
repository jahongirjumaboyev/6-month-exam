import { Link } from 'react-router-dom';
import Logo from '../photo/Logo.png'

import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';


export default function Header() {
    return (
        <div>
            <div className='bg-[#232536] w-400 h-20 mx-auto flex justify-between items-center'>
                <div className='container flex justify-between items-center'>
                    <img src={Logo} alt="" />
                    <nav className='text-[16px] font-medium leading-[24px] text-white flex gap-8 justify-between items-center'>
                        <ul className='text-[16px] font-medium leading-[24px] text-white flex gap-8 justify-between items-center'>
                            <Link to="/">Company</Link>
                            <Link to="/career">Career</Link>
                            <Link to="/blog">Blog</Link>
                        </ul>
                        <button className='text-[#FFD3AF]'>Clone Project  <TrendingFlatIcon /></button>
                    </nav>
                </div>
            </div>
            
        </div>
    )
}

