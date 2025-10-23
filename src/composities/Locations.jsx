import { LocationData } from "../data/Locations.js"
import Location from "./Location.jsx"

function Locations() {
    return (
        <div className="List">
            <table>
                <thead>
                    <tr>
                        <th>Location</th>
                        <th>Rack Type</th>
                        <th>Picking Sequence</th>
                        <th>Picking Priority</th>
                        <th>SKU Type</th>
                    </tr>
                </thead>
                <tbody>
                    {LocationData.map(item => (
                        <Location
                            key={item.Location}
                            Location={item.Location}
                            RackType={item.RackType}
                            PickingSequence={item.PickingSequence}
                            PickingPriority={item.PickingPriority}
                            SKUType={item.SKUType}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Locations