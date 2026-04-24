import React, { useEffect, useMemo, useState } from 'react'
import { Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getImageUrlCandidates } from '../Uitily/ImageURL'
import avatar from '../../images/avatar.png'

const CategoryCard = ({ background, img, title, id }) => {
    const imageCandidates = useMemo(() => getImageUrlCandidates(img), [img]);
    const [imageIndex, setImageIndex] = useState(0);

    useEffect(() => {
        setImageIndex(0);
    }, [img]);

    return (
        <Col
            xs="6"
            sm="6"
            md="4"
            lg="2"
            className="d-flex justify-content-around">
            <div className="allCard mb-2 w-100">
                <Link to={`/products/category/${id}`} className="category-link" style={{ textDecoration: 'none' }}>
                    <div
                        className="categoty-card "
                        style={{ backgroundColor: `${background}` }}></div>
                    <img
                        alt="zcv"
                        src={imageCandidates[imageIndex] || avatar}
                        className="categoty-card-img"
                        onError={() => setImageIndex((prev) => (prev < imageCandidates.length - 1 ? prev + 1 : prev))}
                    />
                    <p className="categoty-card-text my-2">{title}</p>
                </Link>
            </div>
        </Col>
    )
}

export default CategoryCard
