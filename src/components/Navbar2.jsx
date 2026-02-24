import {useNavigate} from 'react-router-dom'


const Navbar2 = () => {
    const navigate=useNavigate();
    const btnclicked=()=>{
        navigate('/')
    }
    return <div className='py-3 px-5 bg-cyan-700'>
        <button onClick={btnclicked} className="bg-emerald-400 px-5 py-2 rounded m-2 cursor-pointer active:scale-95">
            return to home page</button>

        <button onClick={() =>
            navigate(-1)
        } className="bg-emerald-400 px-5 py-2 rounded m-2 cursor-pointer active:scale-95">back</button>


<button onClick={()=>
    {
        navigate(+1)
    }
} className="bg-emerald-400 px-5 py-2 rounded m-2 cursor-pointer active:scale-95">
          Next</button>
    </div>
}
export default Navbar2