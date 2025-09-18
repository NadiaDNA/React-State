import { useState } from 'react';

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const changeUsername = (event) => {
        setUsername(event.target.value);
    };

    const changePassword = (event) => {
        setPassword(event.target.value);
    };

    const login = (event) => {
        event.preventDefault();

        console.log(username)
        console.log(password)
    }

    return (
        <form className="flex flex-col gap-4 p-6">
            <input className="p-4 rounded border" type="text" placeholder="username" value={username} onChange={changeUsername} />
            <input className="p-4 rounded border" type="password" placeholder="password" value={password} onChange={changePassword} />
            <button className="p-4 bg-blue-600 text-white rounded" onClick={login}>Login</button>
        </form>

    )
}
