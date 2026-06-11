import Cart from "../models/Cart.js";
import TryCatch from "../utils/TryCatch";


const createCart = TryCatch(async (req,res)=>{
    try{
    const cart = new Cart({user});
    const createdCart = await Cart.save();
    }
    catch(err){
        throw new Error(err.messsage);
    }
});

module.exports = createCart;