import type { JSX } from 'react';
import '../auth.css';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoginHeader from './loginHeader.tsx';
import LoginBody from './loginBody.jsx';
import LoginFooter from './loginFooter.jsx';
import { userApiLogin } from '../../api/userApi.ts';

function Login(): JSX.Element {
    const [visible, setVisible] = useState<boolean>(true);
    const [email, setEmail] = useState<string | null>('');
    const [password, setPassword] = useState<string | null>('');
    const [errMsg, setErrMsg] = useState<string | null>(null);
    const navigate = useNavigate();

    const userLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        userApiLogin(email, password, setErrMsg, navigate);
    };

    return (
        <main className="auth-page">
            <div className="auth-shell">
                <aside className="auth-intro">
                    <Link className="auth-brand" to="/">
                        <span className="auth-brand-mark" aria-hidden="true">✓</span>
                        TaskFlow
                    </Link>
                    <h1>Make room for your <span>best work.</span></h1>
                    <p className="auth-intro-copy">
                        A calmer place for your tasks, projects, and plans. Pick up right where you left off.
                    </p>
                    <ul className="auth-benefits">
                        <li><span className="auth-benefit-check" aria-hidden="true">✓</span> Keep today’s priorities in view</li>
                        <li><span className="auth-benefit-check" aria-hidden="true">✓</span> See your progress at a glance</li>
                    </ul>
                </aside>
                <section className="auth-card" aria-labelledby="login-title">
                    <LoginHeader />
                    <LoginBody
                        userLogin={userLogin}
                        email={email}
                        setEmail={setEmail}
                        visible={visible}
                        setPassword={setPassword}
                        password={password}
                        setVisible={setVisible}
                        errMsg={errMsg}
                    />
                    <LoginFooter />
                </section>
            </div>
        </main>
    );
}

export default Login;