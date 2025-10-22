import Input from "../../components/Input"
import "./Colors.css"

function Colors({ handleChange }) {
    return (
        <>
            <div>
                <h2 className="sidebar-title color-title">Color</h2>
                <label className="sidebar-label-container">
                    <input type="radio" name="test3" value="" onChange={handleChange} />
                    <span className="checkmark all"></span>All
                </label>

                <Input handleChange={handleChange} value="black" title="Black" color="black" name="test3" />
                <Input handleChange={handleChange} value="blue" title="Blue" color="blue" name="test3" />
                <Input handleChange={handleChange} value="red" title="Red" color="red" name="test3" />
                <Input handleChange={handleChange} value="green" title="Green" color="green" name="test3" />
                <label className="sidebar-label-container">
                    <input type="radio" name="test3" onChange={handleChange} value="white" />
                    <span className="checkmark" style={{ backgroundColor: "white", border: "2px solid black" }}></span>White
                </label>


            </div>
        </>

    )
}

export default Colors
