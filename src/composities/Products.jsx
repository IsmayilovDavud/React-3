import { SKUs } from "../data/SKUs.js"
import Product from "./Product.jsx"

function Products() {
    return (
        <div className="List">
            <table>
                <thead>
                    <tr>
                        <th>SKU Code</th>
                        <th>SKU Name</th>
                        <th>SKU Barcode</th>
                        <th>SKU Size</th>
                        <th>SKU Weight</th>
                        <th>SKU Type</th>
                    </tr>
                </thead>
                <tbody>
                    {SKUs.map(item => (
                        <Product
                            key={item.SKUCode}
                            SKU={item.SKUCode}
                            Name={item.SKUName}
                            Barcode={item.SKUBarcode}
                            Type={item.SKUType}
                            Size={item.SKUSize}
                            Weight={item.SKUWeight}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Products