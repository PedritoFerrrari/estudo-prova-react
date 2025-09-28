import { Link } from 'react-router-dom';

export function UserCard({ id, name, email, onFavorite, isFavorite }) {
    return (
        <div className="border p-4 rounded mb-2 flex justify-between">
            <div>
                <h2 className="font-bold">{name}</h2>
                <p>{email}</p>
                <Link to={`/user/${id}`} className="text-blue-500 underline">
                    Ver detalhes
                </Link>
            </div>
            <button
                onClick={() => onFavorite(id)}
                className="px-2 py-1 bg-gray-200 rounded"
            >
                {isFavorite ? '★ Favorito' : '☆ Favoritar'}
            </button>
        </div>
    );
}
