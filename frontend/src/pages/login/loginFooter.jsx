import { Link } from "react-router-dom";

function LoginFooter() {
    return (
        <footer className="form-footer">
            <p>New to TaskFlow? <Link to="/register">Create an account</Link></p>
        </footer>
    );
}

export default LoginFooter;