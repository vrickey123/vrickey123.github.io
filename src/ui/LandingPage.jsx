import Divider from './Divider';

const LandingPage = (props) => (
    <div id="vincerickey" className="d-flex flex-column justify-content-center py-5" style={{ minHeight: '55vh' }}>
        <h1 className="display-1">{props.title}</h1>
        <Divider height="10px"/>
        <h2 className="mt-3 text-muted">{props.summary}</h2>
    </div>
);

export default LandingPage;