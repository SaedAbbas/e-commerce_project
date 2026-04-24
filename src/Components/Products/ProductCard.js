import React, { useEffect, useMemo, useState } from 'react'
import { Card, Col } from 'react-bootstrap'
import mobile from '../../images/mobile.png'
import rate from "../../images/rate.png";
import { Link } from 'react-router-dom';

import { ToastContainer } from 'react-toastify';
import ProductCardHook from './../../hook/products/product-card-hook';
import { getImageUrlCandidates } from '../Uitily/ImageURL';

const ProductCard = ({ item, favProd }) => {


    const [removeToWishListData, addToWishListData, handelFav, favImg] = ProductCardHook(item, favProd)
    const imageCandidates = useMemo(() => getImageUrlCandidates(item.imageCover), [item.imageCover]);
    const [imageIndex, setImageIndex] = useState(0);

    useEffect(() => {
        setImageIndex(0);
    }, [item.imageCover]);

    return (
        <Col xs="6" sm="6" md="4" lg="3" className="d-flex">

            <Card
                className="my-2"
                style={{
                    width: "100%",
                    height: "345px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#FFFFFF",
                    boxShadow: "0 2px 2px 0 rgba(151,151,151,0.5)",
                }}>
                <Link to={`/products/${item._id}`} style={{ textDecoration: 'none' }}>
                    <Card.Img
                        style={{ height: "228px", width: "100%" }}
                        src={imageCandidates[imageIndex] || mobile}
                        onError={() => setImageIndex((prev) => (prev < imageCandidates.length - 1 ? prev + 1 : prev))}
                    />
                </Link>
                <div className="d-flex justify-content-end mx-2">
                    <img
                        src={favImg}
                        alt=""
                        onClick={handelFav}
                        className="text-center"
                        style={{
                            height: "24px",
                            width: "26px",
                            cursor: 'pointer'
                        }}
                    />
                </div>
                <Card.Body>
                    <Card.Title>
                        <div className="card-title">
                            {item.title}
                        </div>
                    </Card.Title>
                    <Card.Text>
                        <div className="d-flex justify-content-between ">
                            <div className="d-flex">
                                <img
                                    className=""
                                    src={rate}
                                    alt=""
                                    height="16px"
                                    width="16px"
                                />
                                <div className="card-rate mx-2">{item.ratingsAverage || 0}</div>
                            </div>
                            <div className="d-flex">
                                <div className="card-price">
                                    {item.priceAfterDiscount >= 1 ?
                                        (<div><span style={{ textDecorationLine: 'line-through' }}>{item.price}</span> {item.priceAfterDiscount}</div>)
                                        : item.price}
                                </div>
                                <div className="card-currency mx-1">شيكل</div>
                            </div>
                        </div>
                    </Card.Text>
                </Card.Body>
            </Card>
            <ToastContainer />
        </Col>
    )
}

export default ProductCard
