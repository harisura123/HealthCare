import './index.css'
import Headers from '../Headers'
import { useEffect, useState} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
function Home(){
    const [list, setList] = useState([])
    const [searchVal, setSetval] = useState("")
    useEffect(() => {
        axios.get('https://healthbackend-glxd.onrender.com/auth/RegisterData')
        .then(result => setList(result.data))
        .catch(err => console.log(err))
        
    })
    const searchFilter = list.filter(each => each.aadhaarNo == searchVal)
    return(
        <>
        <Headers />
        <div className='HomeContainer'>
            <div className='HomeContainer1'>
                <img src='1000215866-removebg-preview.png' alt='userlogo' className='UserLogoImg'/>
            </div>
             
            <div className='HomeContainer2'>
                       <div className='LoginInputContainer'>
                    <input type='search' value={searchVal} onChange={e => setSetval(e.target.value)} className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖠𝖺𝖽𝗁𝖺𝖺𝗋 𝖭𝗈'/>
                </div>
         
            {searchFilter.map(each => (
                <li>
                        <h1>Name: {each.name}</h1>
                        <h1>RegNo: {each._id.slice(0,5)}</h1>
                        <h1>MobileNo: {each.mobileNo}</h1>
                        <h1>AadhaarNo: {each.aadhaarNo}</h1>
                        <h1>Address: {each.address}</h1>
                        <Link to='/health'><h1>Previous Health Records</h1></Link>
                </li>
            ))}
            </div>
        </div>
        </>
    )
}

export default Home