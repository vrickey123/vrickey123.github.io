import React from 'react';
import { Image } from 'react-bootstrap';

function HeadlineSummaryBulletImgInset(props) {
  const strings = props.items;

  return (
    <div>
        <h3>{props.headline}</h3>
        <p>{props.summary}</p>
        <ul>
            {strings.map((item, index) => (
                // Assign a unique key to each list item
                <li key={index}>
                    {typeof item === 'object' && item !== null && !React.isValidElement(item) && 'label' in item ? (
                        <>
                            <strong>{item.label}:</strong> {item.text}
                        </>
                    ) : (
                        item
                    )}
                </li>
            ))}
        </ul>
        {props.img && <Image fluid src={props.img} />}
        {props.source && <h6><a href={props.sourceLink} target="_blank" rel="noopener noreferrer">{props.source}</a></h6>}
        <br></br>
        <br></br>
    </div>
  );
}

export default HeadlineSummaryBulletImgInset;
