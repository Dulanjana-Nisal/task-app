import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

function RegisterFooter(): JSX.Element {
    return (
        <footer className="form-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </footer>
    );
}

export default RegisterFooter;