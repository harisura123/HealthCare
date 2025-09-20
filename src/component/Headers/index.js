import './index.css'
import { Link } from 'react-router-dom'
function Headers(){
    return(
        <div className='HeaderContainer'>
            <img src='Logo.jpeg' alt='Imgse' className='LogoImg'/>
            <div>
                <Link to='/'><button className='Logbtn'>𝖫𝗈𝗀𝗈𝗎𝗍</button></Link>
            </div>
        </div>
    )
}

export default Headers