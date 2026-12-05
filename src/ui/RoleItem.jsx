const RoleItem = (props) => {
    const summaries = props.summaries ?? [
        props.summaryOne,
        props.summaryTwo,
        props.summaryThree,
        props.summaryFour,
    ].filter(Boolean);

    return (
        <div>
            <h3>{props.title}</h3>
            <h4 className="text-muted">{props.date}</h4>
            {summaries.map((item, index) => (
                <p key={index}>
                    {typeof item === 'object' && item !== null && 'label' in item ? (
                        <>
                            <strong>{item.label}:</strong> {item.text}
                        </>
                    ) : (
                        item
                    )}
                </p>
            ))}
            <br></br>
        </div>
    );
};

export default RoleItem;