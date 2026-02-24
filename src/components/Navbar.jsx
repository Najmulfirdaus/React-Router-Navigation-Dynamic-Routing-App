import {Link} from 'react-router-dom'
const Navbar = () => {
    return <div className='flex justify-between py-4 px-8 bg-cyan-900'>
        <h2 className='text-xl font-bold'>Sheriyans</h2>
        <div className="flex gap-4">
            {/* <a className='text-lg font-medium' href='/'>Home</a>
            <a className='text-lg font-medium' href='/about'>About</a>
            <a  className='text-lg font-medium'href='/contact'>Contact</a> */}
                  

          


            <Link  className='text-lg font-medium' to ='/'>Home</Link>
            <Link  className='text-lg font-medium' to='/about'>About</Link>
            <Link className='text-lg font-medium' to='/contact'>Product</Link>
                <Link className='text-lg font-medium' to='/course'>Course</Link>


</div>

    </div>
   
}
export default Navbar