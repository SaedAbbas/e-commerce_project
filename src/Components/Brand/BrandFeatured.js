import React from 'react'
import { Container, Spinner, Row } from 'react-bootstrap'
import SubTiltle from '../Uitily/SubTiltle'
import BrandCard from './BrandCard'
import brand1 from "../../images/brand1.png";
import HomeBrandHook from '../../hook/brand/home-brand-hook'
import { getImageUrl } from '../Uitily/ImageURL';

const BrandFeatured = ({ title, btntitle }) => {

    const [brand, loading] = HomeBrandHook();

    return (
        <Container className="section-surface">


            <SubTiltle title={title} btntitle={btntitle} pathText="/allbrand" />
            <Row className='my-3 d-flex justify-content-between g-3'>
                {
                    loading === false ? (
                        brand ? (
                            brand.data.slice(0, 5).map((item, index) => {
                                return (<BrandCard id={item._id} key={index} img={getImageUrl(item.image)} />)
                            })
                        ) : <h4>لا يوجد ماركات</h4>
                    ) : <Spinner animation="border" variant="primary" />
                }
            </Row>



        </Container>
    )
}

export default BrandFeatured
