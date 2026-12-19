import { Link } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

function LoginFooter(): JSX.Element {
    return (
        <footer className="form-footer">
            <p>New to TaskFlow? <Link to="/register">Create an account</Link></p>
        </footer>
    );
}

export default LoginFooter;