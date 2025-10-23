
function Product(param) {
    return <>

        <tr>
            <td>{param.SKU}</td>
            <td>{param.Name}</td>
            <td>{param.Barcode}</td>
            <td>{param.Size}</td>
            <td>{param.Weight}</td>
            <td>{param.Type}</td>
        </tr>

    </>
}

export default Product