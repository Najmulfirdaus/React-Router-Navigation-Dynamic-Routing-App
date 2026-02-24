import {useParams} from 'react-router-dom'


const Coursedetail=()=>{

   const param=useParams()
        // console.log(param);
        console.log(param.id)
   

    return (
        <div>
          
        <h1> {param.id}Coursedetail page</h1>
        </div>
    )
}
export default  Coursedetail