import { Button } from "@base-ui/react";
import {useNavigate} from "react-router-dom";
function login(){
    const navigate = useNavigate();
    function handlelogin(){
        navigate("/attendance");
    }
    return(
        <div>
            <h1>Student Login</h1>
            <button onClick={handlelogin}>
                Login
            </button>
        </div>
    );
}
export default Login;