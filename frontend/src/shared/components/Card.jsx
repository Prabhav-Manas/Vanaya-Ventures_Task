const Card = ({
    title,
    children,
    className = "",
}) => {
    return (
        <div className={`card  ${className}`}>
            <div className="card-body">

                {title && (
                    <h3 className="mb-4 text-center">
                        {title}
                    </h3>
                )}

                {children}

            </div>
        </div>
    );
};

export default Card;