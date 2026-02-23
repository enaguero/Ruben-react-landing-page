import React from "react";

import Card from "./Card";

function Gallery() {
    const cards = [
        {
            title: "Card 1",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo unde molestiae atque repellendus eum sequi ex maiores facilis voluptatibus"
        },
        {
            title: "Card 2",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo unde molestiae atque repellendus eum sequi ex maiores facilis voluptatibus Lorem ipsum dolor sit amet, consectetur adipisicing elit."
        },
        {
            title: "Card 3",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo unde molestiae atque repellendus eum sequi ex maiores facilis voluptatibus"
        },
        {
            title: "Card 4",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo unde molestiae atque repellendus eum sequi ex maiores facilis voluptatibus Lorem ipsum dolor sit amet, consectetur adipisicing elit."
        }
    ];

    return (
        <div className="container-fluid text-center px-0">
            <div className="row align-items-start flex-md-row flex-column">
                {cards.map((card) => (
                    <div key={card.title} className="col my-2">
                        <Card title={card.title} text={card.text} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery;
