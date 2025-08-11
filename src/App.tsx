import { useMemo, useState } from "react";
import "./App.css";
import Entete from "./components/Entete";
import List from "./components/List";

const DATA = [
    {
        id: "689860e3c7b4e341c7d8d15a",
        name: "Leonor Pickett",
        description:
            "is veniam laboris irure deserunt sint ut eiusmod. Culpa ullamco deserunt sit eiusmod.Culpa ullamco deserunt sit eiusmod.",
        isLiked: false,
    },
    {
        id: "689860e3cf26256cb7edc2b0",
        name: "Ofelia Hayden",
        description:
            "ugiat et culpa duis ut eu officia eu laborum. Culpa ullamco deserunt sit eiusmod. Culpa ullamco deserunt sit eiusmod.",
        isLiked: false,
    },
    {
        id: "689860e37cdb42cc8ecfce65",
        name: "Rich Hull",
        description:
            " Labore consequat excepteur ea et cupidatat. Aute veniam aliqua do amet qui nisi cillum ut adipisicing deserunt ex proident consectetur cupidatat.",
        isLiked: false,
    },
    {
        id: "689860e3bf4aa9fbe127d3e2",
        name: "Price Mayer",
        description:
            "iam consectetur elit. Consectetur aute sunt anim ut aute aliqua labore officia. Veniam mollit consectetur eu Lorem proident do id ullamco enim.",
        isLiked: false,
    },
    {
        id: "689860e307b6d24a7c835eb6",
        name: "Herring Moon",
        description:
            "or pariatur reprehenderit in dolor exercitation enim qui excepteur occaecat voluptate sunt ea. Quis aliquip excepteur aliqua anim.",
        isLiked: false,
    },
    {
        id: "689860e33c163049ffa603f1",
        name: "Bennett Schultz",
        description:
            "m officia. Excepteur irure non qui aliquip minim sunt mollit labore veniam aute exercitation qui ad irure. Laboris sunt nisi cillum ex anim labore laboris dolore veniam aute in.",
        isLiked: false,
    },
    {
        id: "689860e3c79a5d35c534bdbe",
        name: "Yolanda Sampson",
        description:
            "at consectetur nisi ullamco. In veniam enim in in proident. Ea aliquip laborum nisi ipsum dolor sunt minim aliqua incididunt esse.",
        isLiked: false,
    },
    {
        id: "689860e35e3fcf780834a0fd",
        name: "Stafford Hobbs",
        description:
            "Sunt Lorem sint sit irure do qui quis cupidatat sit et duis quis eu deserunt. Lorem voluptate nostrud pariatur est cupidatat id quis voluptate esse voluptate id Lorem ullamco.",
        isLiked: false,
    },
    {
        id: "689860e34dc1b81d0544aaad",
        name: "Deanne Stevenson",
        description:
            " ut enim minim in. Aute occaecat do id in aliquip consectetur ullamco quis esse anim labore mollit. Aliquip proident commodo ullamco culpa qui amet mollit eiusmod culpa exercitation.",
        isLiked: false,
    },
    {
        id: "689860e36de14ba767248dd2",
        name: "Case Gregory",
        description:
            " Culpa ullamco deserunt sit eiusmod Culpa ullamco deserunt sit eiusmod. Culpa ullamco deserunt sit eiusmod.",
        isLiked: false,
    },
];

function App() {
    const [posts, setPosts] = useState(DATA);

    const handleLike = (id: string) => {
        setPosts((prev) =>
            prev.map((user) =>
                user.id === id ? { ...user, isLiked: !user.isLiked } : user
            )
        );
    };

    //Counts the number of likes
    const likedCount = useMemo(
        () => posts.filter((user) => user.isLiked).length,
        [posts]
    );
    console.log("CAlcul du compteur");

    const handleDelete = (id: string) => {
        const copyUsers = posts.filter((user) => user.id != id);
        setPosts(copyUsers);
    };

    return (
        <div className="flex flex-col items-center justify-center bg-slate-800 text-white">
            <Entete likeNumber={likedCount} />
            <div className="flex flex-col gap-4">
                {posts.map((p) => (
                    <List
                        user={p}
                        key={p.id}
                        onLike={handleLike}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;
