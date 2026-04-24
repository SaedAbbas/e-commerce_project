import React, { useState, useEffect } from 'react'
import { Container, Row } from 'react-bootstrap'
import SubTiltle from '../Uitily/SubTiltle'
import ProductCard from './ProductCard'
import { useDispatch, useSelector } from 'react-redux';
import { getProductWishList } from '../../redux/actions/wishListAction';
import CardContainerHook from './../../hook/products/card-container-hook';

const CardProductsContainer = ({ title, btntitle, pathText, products }) => {

    const [favProd] = CardContainerHook()

    return (
        <Container className="section-surface">
            {products ? (<SubTiltle title={title} btntitle={btntitle} pathText={pathText} />) : null}
            <Row className='my-3 d-flex justify-content-between g-3'>
                {
                    products && products.length > 0 ? (
                        products.map((item, index) => <ProductCard favProd={favProd} key={index} item={item} />)
                    ) : <h5 className="text-center py-4">لا يوجد منتجات حاليا</h5>

                }

            </Row>
        </Container>
    )
}

export default CardProductsContainer
