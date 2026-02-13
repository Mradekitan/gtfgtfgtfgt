function Product(props) {

  return (
    <div className="card">
      <h1 className="product-name">{props.name}</h1>
      <img src={props.image} alt={props.name} />
      <p className="desc">{props.description}</p>
      </div>
    
  );
}

export default Product