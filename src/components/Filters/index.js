import "./index.css"

const Filters = () => (
    <>
        <div className="background-container">
            <div className="input-container">
                <input type="checkbox" value="costomize" className="checkbox-input" />
                <label id="costomize" className="label-value">Costimize</label>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">IDEAL FOR</summary>
                    <div className="option-container">
                        <div className="card">
                            <input type="checkbox" value="detail" className="checkbox1" />
                            <label className="label1">Men</label>
                        </div>
                        <div className="card">
                            <input type="checkbox" value="detail" className="checkbox1" />
                            <label className="label1">Women</label>
                        </div>
                        <div className="card">
                            <input type="checkbox" value="detail" className="checkbox1" />
                            <label className="label1">Kids</label>
                        </div>
                    </div>
                </details>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">OCCASION</summary>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Casual</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Formal</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Party</label>
                    </div>
                </details>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">WORK</summary>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Office Wear</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Smart Casual</label>
                    </div>
                </details>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">FABRIC</summary>
                    <div className="card">
                        <input type="checkbox" value="detail" />
                        <label className="label1">Cotton</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Silk</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Denim</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Polyester</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Leather</label>
                    </div>
                </details>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">SEGMENT</summary>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Daily Wear</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Office Wear</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Party Wear</label>
                    </div>
                </details>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">SUITABLE FOR</summary>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">XS</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">S</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">M</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">L</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">XL</label>
                    </div>
                </details>
            </div>
            <hr />
            <div className="ideal-container">
                <details className="details">
                    <summary className="heading-name">PATTERN</summary>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Solid / Plain</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1" />
                        <label className="label1">Striped</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1"/>
                        <label className="label1">Printed</label>
                    </div>
                    <div className="card">
                        <input type="checkbox" value="detail" className="checkbox1"/>
                        <label className="label1">Checked / Checkered</label>
                    </div>
                </details>
            </div>
        </div>
    </>
)

export default Filters