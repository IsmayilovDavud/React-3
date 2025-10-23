function Location(param) {
    return <>
        <tr>
            <td>{param.Location}</td>
            <td>{param.RackType}</td>
            <td>{param.PickingSequence}</td>
            <td>{param.PickingPriority}</td>
            <td>{param.SKUType}</td>
        </tr>

    </>
}

export default Location