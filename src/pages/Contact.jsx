import {Link,Outlet} from 'react-router-dom'
const Contact=()=>{
    return <div>

        <div className="flex gap-8 justify-center align-center py-4">
            <Link  className='font-semibold text-xl'to='/contact/men'>men</Link>
            <Link  className='font-semibold text-xl'  to='/contact/women'>women</Link>
        </div>
        <Outlet/>
      
    </div>
}
export default Contact