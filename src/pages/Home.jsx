import { useEffect, useMemo, useReducer, useState } from 'react';
import { api } from '../services/api';
import { UserCard } from '../components/UserCard';
import { SearchBar } from '../components/SearchBar';

function favoritesReducer(state, action) {
    switch (action.type) {
        case 'TOGGLE_FAVORITE':
            return state.includes(action.id)
                ? state.filter((fav) => fav !== action.id)
                : [...state, action.id];
        default:
            return state;
    }
}

export function Home() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [favorites, dispatch] = useReducer(favoritesReducer, []);

    useEffect(() => {
        api.get('/users').then((res) => setUsers(res.data));
    }, []);

    const filteredUsers = useMemo(() => {
        return users.filter((u) =>
            u.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search]);

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Lista de Usuários</h1>
            <SearchBar search={search} setSearch={setSearch} />
            {filteredUsers.map((user) => (
                <UserCard
                    key={user.id}
                    id={user.id}
                    name={user.name}
                    email={user.email}
                    onFavorite={(id) => dispatch({ type: 'TOGGLE_FAVORITE', id })}
                    isFavorite={favorites.includes(user.id)}
                />
            ))}
        </div>
    );
}
