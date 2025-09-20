import "./index.css"
import Headers from "../Headers"
import { Link } from "react-router-dom"
function Health(){
    return(
        <>
        <Headers />
        <div className="HealthContainer">
            <h1 className="Detailstext">Details of Patient Health Records</h1>
            <ul>
                <li className="HealthLi">
                    <Link to='/blood' className="HealthLi">
                    Blood Test
                    </Link>
                </li>
                <li className="HealthLi">
                    <Link to='/sugar' className="HealthLi">
                    Sugar Test
                    </Link>
                </li>
                <li className="HealthLi">
                    <Link to='/D' className="HealthLi">
                    Any Diseases Reports
                    </Link>
                </li>
            </ul>
        </div>
        </>
        
    )
}

export default Health