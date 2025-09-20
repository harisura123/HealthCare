import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faUser,  faFingerprint} from '@fortawesome/free-solid-svg-icons'

import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

function Login(){
    const [aadhaarNo, setAadhaarNo] = useState('')
    const [error, SetErrors] = useState('')
    const navigate = useNavigate()
    
    const onLoginElement = async (event) => {
        event.preventDefault()
        axios.post('https://healthbackend-glxd.onrender.com/auth/Login', {aadhaarNo})
        .then(result => {
            console.log(result.data)
            if (result.data === 'Login SuccessFully!'){
                    navigate('/home')
                }else{
                    SetErrors(result.data)
                }
            })
            .catch(err => SetErrors(err))
    }
    return(
        <div className='LoginMainContainer'>
            <div className='LoginImgContainer1'>
                <h1 className='LoginPara'>
                    𝓑𝓮<br/>
                    𝙃𝙚𝙖𝙡𝙩𝙝𝙮<br/>
                    𝓑𝓮<br/>
                    𝑯𝒂𝒑𝒑𝒚<br/>
                </h1>
            </div>
            <div className='LoginContainer'>
                <h1 className='LoginText'>𝖫𝗈𝗀𝗂𝗇 𝖥𝗈𝗋 𝖧𝖾𝖺𝗅𝗍𝗁 𝖱𝖾𝖼𝗈𝗋𝖽𝗌</h1>
                <form className='LoginForm' onSubmit={onLoginElement}>
                <div className='LoginInputContainer'>
                    <input type='text' className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖱𝖾𝗀𝗂𝗌𝗍𝗋𝖺𝗍𝗂𝗈𝗇 𝖨𝖣'/>
                    <FontAwesomeIcon icon={faUser} beat style={{color: "#202526",}}/>
                </div>
                <div className='LoginInputContainer'>
                    <input type='number' value={aadhaarNo} onChange={e => setAadhaarNo(e.target.value)} className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖠𝖺𝖽𝗁𝖺𝖺𝗋 𝖭𝗈'/>
                    <FontAwesomeIcon icon={faFingerprint} beat style={{color: "#202526",}}/>
                </div>
                <button type='submit' className='Login_button'>𝙻𝚘𝚐𝚒𝚗</button>
                <p className='RegistereHead'>Don't have an account? <span className='RegisterSpan'><Link to='/Reg'>Register</Link></span></p>
                <p className='error_msg'>{error}</p>
                <div>
                </div>
                </form>
            </div>
        </div>
    )
}

export default Login