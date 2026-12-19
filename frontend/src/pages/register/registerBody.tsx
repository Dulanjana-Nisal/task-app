import React from 'react';
import close_eye from '../../assets/svgs/close-eye.svg';
import open_eye from '../../assets/svgs/open-eye.svg';
import changeVidible from '../../utils/buttons.ts';
import type { JSX } from 'react/jsx-runtime';

type RegisterBodyProps = {
    userRegister: (value: React.SubmitEvent<HTMLFormElement>) => void;
    name: string;
    setName: (value: string) => void;
    email: string;
    setEmail: (value: string) => void;
    visible: boolean;
    password: string;
    setPassword: (value: string) => void;
    setVisible: (value: boolean) => void;
    errMsg: string | null;
}
function RegisterBody({ userRegister, name, setName, email, setEmail, visible, password, setPassword, setVisible, errMsg }: RegisterBodyProps): JSX.Element {
    return (
        <div className="form-body">
            <form onSubmit={userRegister}>
                <div className="auth-field">
                    <label htmlFor="register-name">Your name</label>
                    <input
                        id="register-name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        autoComplete="name"
                        required
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="auth-field">
                    <label htmlFor="register-email">Email address</label>
                    <input
                        id="register-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        autoComplete="email"
                        required
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="auth-field">
                    <label htmlFor="register-password">Password</label>
                    <div className="auth-password-field">
                        <input
                            id="register-password"
                            name="password"
                            type={visible ? 'password' : 'text'}
                            placeholder="Create a password"
                            value={password}
                            autoComplete="new-password"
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
                <button className="auth-submit" type="submit">Create account</button>
            </form>
        </div>
    );
}

export default RegisterBody;