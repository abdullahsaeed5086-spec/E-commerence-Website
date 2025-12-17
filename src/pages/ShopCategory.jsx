import React, { useContext } from 'react'
import "./CSS/ShopCategory.css"
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from "../components/Assets/dropdown_icon.png"
import Item from '../components/Item/Item'

const ShopCategory = (props) => {
  const {all_product}=useContext(ShopContext)
  return (
    <div className='shop-category'>
      <img className='shop-category-banner' style={{height:"200px", width:"850px"}} src={props.banner} alt="" />
      <div className="shop-category-indexsort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shop-category-sort">
          sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="shopcategory-product">
        {all_product?.map((item,index)=>{
        if(props.category===item.category){
           return <Item key={index} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        }else{
          return null;
        }
        })}
      </div>
      <center>
      <div className="shopcategory-loadmore">
        Explore More
      </div>
      </center>

    </div>
  )
}

export default ShopCategory
