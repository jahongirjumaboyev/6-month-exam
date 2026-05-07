import policyimg from '../photo/Privacy.png'

export default function Policy(){
    return(
        <div className='container'>
            <h1 className='text-4xl font-bold mt-10 ml-15 pb-10'>Privacy Policy</h1>
            <img src={policyimg} alt="" />
        </div>
    )
}