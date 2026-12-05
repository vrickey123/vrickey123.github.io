import React from 'react';
import { Row, Col, Image } from 'react-bootstrap'

// Stack the columns on mobile by making xs full-width. 
// Otherwise use half-width md=6.
// Add margin top to xs and s.
const renderItem = (item) => (
    typeof item === 'object' && item !== null && !React.isValidElement(item) && 'label' in item ? (
        <>
            <strong>{item.label}:</strong> {item.text}
        </>
    ) : (
        item
    )
);

const renderBullets = (summaryBullets) => (
    <ul>
        {summaryBullets.map((bullet, index) => (
            <li key={index}>{renderItem(bullet)}</li>
        ))}
    </ul>
);

const RightAlignedImageContentRow = (props) => (
    <Row className="mb-5 mt-5">
        <Col xs={12} md={6}>
            <h1>{props.title}</h1>
            {props.subtitle && <h2 className="text-muted">{props.subtitle}</h2>}
            {Array.isArray(props.summary)
                ? props.summary.map((paragraph, index) => <p key={index}>{renderItem(paragraph)}</p>)
                : props.summary && <p>{props.summary}</p>}
            {props.summaryBullets && renderBullets(props.summaryBullets)}
            {props.children}
        </Col>
        <Col xs={12} md={6} className="mt-5 mt-md-0">
            <Image fluid src={props.img} />
            {props.caption && <p className="text-muted mt-2"><small>{props.caption}</small></p>}
        </Col>
    </Row>
);

export default RightAlignedImageContentRow;