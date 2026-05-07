import { Link } from "react-router-dom";
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import Blog from '../photo/blog.png'



export default function BlogPage(){
    return(
        <div className="container flex justify-between">
            <div className="mt-50">
                <p className="font-bold text-5xl w-[624px]">Breaking the code How did we build our Figma plugin </p>
                <p className="w-100 mt-10 pb-10">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The Maker is a decentralized. We aim to attain the.</p>
                <Link to='/bloginner' className='text-[#5D5FEF]'>Read more <TrendingFlatIcon/></Link>
            </div>
            <img className="mt-20" src={Blog} alt="" />
        </div>
    )
}