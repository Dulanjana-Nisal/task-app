import type { JSX } from 'react/jsx-runtime';
import close_eye from '../../assets/svgs/close-eye.svg';
import open_eye from '../../assets/svgs/open-eye.svg';
import changeVidible from '../../utils/buttons.ts';
import React from 'react';

type LoginBodyProps = {
    userLogin: (value: React.SubmitEvent<HTMLFormElement>) => void;
    email: string;
    setEmail: (value :string) => void;
    visible: boolean;
    setPassword: (value: string) => void;
    password: string;
    errMsg: string | null;
    setVisible: (value: boolean) => void;
}

function LoginBody({ userLogin, email, setEmail, visible, setPassword, password, errMsg, setVisible }: LoginBodyProps): JSX.Element {
    return (
        <div className="form-body">
            <form onSubmit={userLogin}>
                <div className="auth-field">
                    <label htmlFor="login-email">Email address</label>
                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        value={email}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="auth-field">
                    <label htmlFor="login-password">Password</label>
                    <div className="auth-password-field">
                        <input
                            id="login-password"
                            name="password"
                            type={visible ? 'password' : 'text'}
                            placeholder="Enter your password"
                            value={password}
                            autoComplete="current-password"
                            required
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            className="auth-password-toggle"
                            type="button"
                            aria-label={visible ? 'Show password' : 'Hide password'}
                            onClick={() => changeVidible(visible, setVisible)}
                        >
                            <img src={visible ? close_eye : open_eye} alt="" />
                        </button>
                    </div>
                </div>
                {errMsg && <p className="auth-message" role="alert">{errMsg}</p>}
                <button className="auth-submit" type="submit">Sign in</button>
            </form>
        </div>
    );
}
export default LoginBody;