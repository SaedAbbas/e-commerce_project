import React from 'react'
import { Container, Col, Row } from 'react-bootstrap';
import Pagination from '../../Components/Uitily/Pagination';
import ViewSearchProductsHook from '../../hook/products/view-search-products-hook';
import CardProductsContainer from './../../Components/Products/CardProductsContainer';
import { useParams } from 'react-router-dom';
import ViewAllProductsCategoryHook from './../../hook/products/view-all-products-category-hook';

const ProductsByCategory = () => {

    const { id } = useParams()


    const [items, pagination, onPress] = ViewAllProductsCategoryHook(id)
    if (pagination)
        var pageCount = pagination
    else
        pageCount = 0

    const hasProducts = items && items.length > 0;

    return (
        <div style={{ minHeight: '670px' }}>

            <Container>
                <Row className='d-flex flex-row'>

                    <Col sm="12" >
                        <CardProductsContainer products={items} title="" btntitle="" />
                    </Col>
                </Row>
                {
                    hasProducts && pageCount > 1 ? (
                        <div className='d-flex justify-content-center mt-4'>
                            <Pagination pageCount={pageCount} onPress={onPress} />
                        </div>
                    ) : null
                }
                {!hasProducts ? <h2 className='text-center py-4'>لا يوجد منتجات في هذا التصنيف</h2> : null}
            </Container>
        </div>
    )
}

export default ProductsByCategory