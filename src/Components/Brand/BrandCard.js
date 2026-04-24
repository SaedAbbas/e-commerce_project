import React, { useEffect, useMemo, useState } from 'react'
import { Col, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getImageUrlCandidates } from '../Uitily/ImageURL'
import avatar from '../../images/avatar.png'

const BrandCard = ({ img, id }) => {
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
      className="d-flex justify-content-center">
      <Card
        className="my-1 brand-card"
        style={{
          width: "100%",
          height: "151px",
          borderRadius: "14px",
          border: "none",
          backgroundColor: "#FFFFFF",
        }}>
        <Link to={`/products/brand/${id}`} style={{ textDecoration: 'none' }}>
          <Card.Img
            style={{ width: "100%", height: "151px" }}
            src={imageCandidates[imageIndex] || avatar}
            onError={() => setImageIndex((prev) => (prev < imageCandidates.length - 1 ? prev + 1 : prev))}
          />
        </Link>
      </Card>
    </Col>
  )
}

export default BrandCard
