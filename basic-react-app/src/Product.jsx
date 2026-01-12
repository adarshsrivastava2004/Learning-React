import Price from "./Price";
import "./Product.css"
function Product ({title}) {
   let oldPrices =["12,495","11,900","1,599","599"];
   let newPrices =["8,999","9,199","899","278"];
    return (
        <div className="Product" >
           <h4>{title}</h4>
           <p>Description</p>
           <Price/>
        </div>
    );
}

export default Product;