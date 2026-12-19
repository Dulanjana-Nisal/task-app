import type { JSX } from "react";

function RegisterHeader(): JSX.Element {
    return (
        <header className="form-header">
            <h2 id="register-title">Create your account</h2>
            <p>Get started with your personal TaskFlow workspace.</p>
        </header>
    );
}

export default RegisterHeader;