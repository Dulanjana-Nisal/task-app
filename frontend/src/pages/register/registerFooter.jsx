import { Link } from "react-router-dom";

function RegisterFooter() {
    return (
        <footer className="form-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </footer>
    );
}

export default RegisterFooter;