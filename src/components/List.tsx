type UserProp = {
    user: {
        id: string;
        name: string;
        description: string;
        isLiked: boolean;
    };
    onLike: (id: string) => void;
    onDelete: (id: string) => void;
};
export default function List({ user, onLike, onDelete }: UserProp) {
    return (
        <div
            className={`card md:w-150 flex flex-row py-4 px-6 m-3 gap-2 justify-between ${
                user.isLiked ? "bg-purple-400" : " bg-purple-600"
            }`}
        >
            <div>
                <p className="font-bold text-amber-300">{user.name}</p>
                <p>{user.description}</p>
            </div>
            <div className="flex flex-col gap-3">
                <button
                    className="btn btn-success "
                    onClick={() => onLike(user.id)}
                >
                    {user.isLiked ? "Déja liké" : "Liker"}
                </button>
                <button
                    className="btn btn-warning"
                    onClick={() => onDelete(user.id)}
                >
                    Effacer
                </button>
            </div>
        </div>
    );
}
