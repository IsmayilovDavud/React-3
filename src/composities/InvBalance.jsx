import { Inventory } from "../data/Inventory.js"

function InvBalance() {

    function InvBal(param) {
        return <>
            <tr>
                <td>{param.Location}</td>
                <td>{param.SKUCode}</td>
                <td>{param.SKUName}</td>
                <td>{param.Totalqty}</td>
                <td>{param.Orderedqty}</td>
                <td>{param.Availableqty}</td>
            </tr>

        </>
    }

return (
    <div className="List">
        <table>
            <thead>
                <tr>
                    <th>Location</th>
                    <th>SKU Name</th>
                    <th>Total qty</th>
                    <th>Ordered qty</th>
                    <th>Available qty</th>
                </tr>
            </thead>
            <tbody>
                {Inventory.map(item => (
                    <InvBal
                        key={item.Location}
                        Location={item.Location}
                        SKUCode={item.SKUCode}
                        SKUName={item.SKUName}
                        Totalqty={item.Totalqty}
                        Orderedqty={item.Orderedqty}
                        Availableqty={item.Availableqty}
                    />
                ))}
            </tbody>
        </table>
    </div>
)
}

export default InvBalance