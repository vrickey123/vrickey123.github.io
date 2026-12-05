import { Button, Card } from 'react-bootstrap';

function OpenSourceCard(props) {
    return (
        <Card bg="light" className="h-100">
            <Card.Header className="text-muted">{props.header}</Card.Header>
            <Card.Body className="d-flex flex-column">
                <Card.Title>{props.title}</Card.Title>
                <Card.Text>{props.summary}</Card.Text>
                <div className="mt-auto d-grid gap-2">
                    <Button variant="primary" href={props.gitHubUrl} target="_blank" rel="noopener noreferrer">GitHub</Button>
                    {props.sampleAppUrl && (
                        <Button variant="secondary" href={props.sampleAppUrl} target="_blank" rel="noopener noreferrer">Sample App</Button>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}

export default OpenSourceCard;