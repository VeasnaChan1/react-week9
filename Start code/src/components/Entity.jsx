function Entity({ name, health}){
    const percentage = Math.max(0, Math.min(100, health));
    return(
        <div className="container">
            <h2>{name}</h2>
            <div className="healthbar">
                <div className="healthbar__value" style={{width: percentage + "%" }}> </div>
            </div>
            <p>{percentage}</p>
        </div>

    );
}
export default Entity;