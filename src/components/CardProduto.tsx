


function CardProduto({image, name} : {image: string, name: string}) {

    return (
        <div className="overflow-hidden rounded-md bg-base-dark-bg text-base-fg border-2 border-base-fade-fg shadow-md shadow-black/50 shrink">
            <div className="group bg-amber-50 w-full aspect-square flex items-center justify-center overflow-hidden">
                <img src={image} alt="não foi possivel carregar a imagem do produto" className="w-full h-full object-cover transition-all duration-300 group-hover:object-contain"/>
            </div>
            <h1 className="text-2xl text-center m-4">{name}</h1>
        </div>
    )
}

export default CardProduto