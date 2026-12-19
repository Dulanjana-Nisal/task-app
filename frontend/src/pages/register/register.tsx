import '../auth.css';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterHeader from './registerHeader.tsx';
import RegisterFooter from './registerFooter.tsx';
import RegisterBody from './registerBody.tsx';
import { userApiRegister } from '../../api/userApi.ts';
import type { JSX } from 'react';

function Register(): JSX.Element {
    const [visible, setVisible] = useState<boolean>(true);
    const [email, setEmail] = useState<string>('');
    const [name, setName] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [errMsg, setErrMsg] = useState<string | null>(null);
    const navigate = useNavigate();

    const userRegister = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        userApiRegister(name, email, password, setErrMsg, navigate);
    };

    return (
        <main className="auth-page">
            <div className="auth-shell">
                <aside className="auth-intro">
                    <Link className="auth-brand" to="/">
                        <span className="auth-brand-mark" aria-hidden="true">✓</span>
                        TaskFlow
                    </Link>
                    <h1>Your week, <span>with room to breathe.</span></h1>
                    <p className="auth-intro-copy">
                        Bring your to-dos and projects into one clear workspace, then focus on what matters next.
                    </p>
                    <ul className="auth-benefits">
                        <li><span className="auth-benefit-check" aria-hidden="true">✓</span> Start with a simple task list</li>
                        <li><span className="auth-benefit-check" aria-hidden="true">✓</span> Build momentum one day at a time</li>
                    </ul>
                </aside>
                <section className="auth-card" aria-labelledby="register-title">
                    <RegisterHeader />
                    <RegisterBody
                        userRegister={userRegister}
                        setName={setName}
                        name={name}
                        email={email}
                        setEmail={setEmail}
                        visible={visible}
                        password={password}
                        setPassword={setPassword}
                        setVisible={setVisible}
                        errMsg={errMsg}
                    />
                    <RegisterFooter />
                </section>
            </div>
        </main>
    );
}

export default Register;