import Divider from './Divider';

const LandingPage = (props) => (
    <div className="vh-100 d-flex flex-column justify-content-center">
        <h1 className="display-1">{props.title}</h1>
        <Divider height="10px"/>
        <h2 className="mt-3 text-muted">{props.summary}</h2>
    </div>
);

export default LandingPage;