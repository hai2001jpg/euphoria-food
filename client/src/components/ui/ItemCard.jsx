import { Link } from "react-router-dom"

function ItemCard(props) {
    return ( 
        <div className="flex flex-col bg-primary/75 rounded-lg w-full h-full gap-2">
            <img src={props.img} alt={props.name} className="object-cover h-48 w-full bg-center rounded-t-lg"/>
            <div className="flex flex-col flex-1 p-2 justify-between">
                <h2 className="text-white poppins font-normal text-xl text-pretty">{props.name}</h2>
                <div className="flex flex-row justify-between items-end">
                    <p className="text-accent poppins text-3xl">{props.price} €</p>
                    <Link to="" className="p-2 flex flex-row gap-1 items-center justify-center
                        bg-secondary text-primary-subtle hover:bg-secondary-light text-sm font-sans 
                        transition duration-300 cursor-pointer">
                        Zistiť viac →
                    </Link>
                </div>
            </div>
        </div>
     );
}

export default ItemCard;