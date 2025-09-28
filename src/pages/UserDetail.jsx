import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';

export function UserDetail() {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        api.get(`/users/${id}`).then((res) => setUser(res.data));
    }, [id]);

    if (!user) return <p>Carregando...</p>;

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">{user.name}</h1>
            <p>Email: {user.email}</p>
            <p>Telefone: {user.phone}</p>
            <p>Website: {user.website}</p>
            <Link to="/" className="text-blue-500 underline">
                Voltar
            </Link>
        </div>
    );
}
