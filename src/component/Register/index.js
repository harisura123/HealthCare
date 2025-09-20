import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faUser,  faFingerprint, faMobileScreenButton, faLocationDot} from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

function Register(){
    const [name, setName] = useState('')
    const [mobileNo, setMobileNo] = useState('')
    const [aadhaarNo, setAadhaarNo] = useState('')
    const [address, setAddress] = useState('')
    const [error, SetErrors] = useState('')
    const navigate = useNavigate()
    
    const onRegisterElement = async (event) => {
        event.preventDefault()
        axios.post('https://healthbackend-glxd.onrender.com/auth/Register', {name, mobileNo, aadhaarNo, address})
        .then(result => {
            console.log(result.data)
                if (result.data === 'User Register SuccessFully!'){
                    navigate('/')
                }else{
                    SetErrors(result.data)
                }
            })
            .catch(err => SetErrors(err))
    }
    return(
        <div className='RegMainContainer'>
            <div className='RegContainer'>
                <h1 className='RegText'>𝖱𝖾𝗀𝗂𝗌𝗍𝖾𝗋 𝖥𝗈𝗋 𝖧𝖾𝖺𝗅𝗍𝗁 𝖱𝖾𝖼𝗈𝗋𝖽𝗌</h1>
                <form className='RegForm' onSubmit={onRegisterElement}>
                <div className='RegInputContainer'>
                    <input type='text' value={name} onChange={e => setName(e.target.value)} className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖭𝖺𝗆𝖾'/>
                    <FontAwesomeIcon icon={faUser} beat style={{color: "#202526",}}/>
                </div>
                <div className='RegInputContainer'>
                    <input type='number' value={mobileNo} onChange={e => setMobileNo(e.target.value)} className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖬𝗈𝖻𝗂𝗅𝖾 𝖭𝗈'/>
                    <FontAwesomeIcon icon={faMobileScreenButton} beat style={{color: "#202526",}}/>
                </div>
                <div className='RegInputContainer'>
                    <input type='number' value={aadhaarNo} onChange={e => setAadhaarNo(e.target.value)} className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖠𝖺𝖽𝗁𝖺𝖺𝗋 𝖭𝗈'/>
                    <FontAwesomeIcon icon={faFingerprint} beat style={{color: "#202526",}}/>
                </div>
                <div className='RegInputContainer'>
                    <input type='text' value={address} onChange={e => setAddress(e.target.value)} className='InputLogin' placeholder='𝖤𝗇𝗍𝖾𝗋 𝖸𝗈𝗎𝗋 𝖠𝖽𝖽𝗋𝖾𝗌𝗌'/>
                    <FontAwesomeIcon icon={faLocationDot} beat style={{color: "#202526",}}/>
                </div>
                <button type='submit' className='Login_button'>𝚁𝚎𝚐𝚒𝚜𝚝𝚎𝚛</button>
                <p className='RegistereHead'>Have an account? <span className='RegisterSpan'><Link to='/'>Login</Link></span></p>
                <p className='error_msg'>{error}</p>
                <div>
                </div>
                </form>
            </div>
        </div>
    )
}

export default Register