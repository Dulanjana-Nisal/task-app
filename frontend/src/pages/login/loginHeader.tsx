import type { JSX } from "react/jsx-runtime";

function LoginHeader(): JSX.Element {
    return (
        <header className="form-header">
            <h2 id="login-title">Welcome back</h2>
            <p>Sign in to pick up where you left off.</p>
        </header>
    );
}

export default LoginHeader;