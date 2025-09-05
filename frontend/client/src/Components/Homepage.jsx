import {Link} from "react-router-dom"
const Homepage = () =>{
    return(
        <>
         <div class="container">
        <svg class="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#4a6bff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
            <path d="M16 11h6m-3-3v6"></path>
        </svg>
        <h1 class="welcome-text">Welcome to LuvToChat</h1>
        <div class="buttons-container">
            <Link to = "/login">
            <button class="btn login-btn">Login</button>
            </Link>
            <Link to = "/register">
            <button class="btn register-btn">Register</button>
            </Link>
            <Link to = "/profile">
            <button class="btn profile-btn">Profile</button>
            </Link>
        </div>
    </div>
        </>
    )
}
export default Homepage