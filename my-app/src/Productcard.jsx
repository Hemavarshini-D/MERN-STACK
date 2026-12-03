function Productcard({name,image}) {
    return (
        <>
        <div>
            <h1>Product card</h1>
            <p>Name:{name}</p>
            <img src={image} alt={name} />
        </div>
        </>


    )
}
export default Productcard