type EnteteProps = {
    likeNumber: number;
};
export default function Entete({ likeNumber }: EnteteProps) {
    return (
        <div>
            <h1 className="text-2xl my-2">
                Nombre de personnes likés:{likeNumber}
            </h1>
        </div>
    );
}
