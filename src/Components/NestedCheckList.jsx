const NestedCheckList = ({ data, setData, isChild = false }) => {
    const handleSelect = (checked, id) => {
        setData((prev) => updateTree(prev, id, checked))
    }

    const updateChildren = (children, bool) => {
        return children.map(child => ({
            ...child,
            isSelected: bool,
            children: child.children ? updateChildren(child.children, bool) : undefined
        }));
    }

    const updateTree = (list, id, bool) => {
        return list.map(item => {

            if (item.id === id) {
                return {
                    ...item,
                    isSelected: bool,
                    children: item.children ? updateChildren(item.children, bool) : undefined
                };
            }

            if (item.children) {
                const updatedChildren = updateTree(item.children, id, bool);
                const allSelected = updatedChildren.every(c => c.isSelected);

                return {
                    ...item,
                    children: updatedChildren,
                    isSelected: allSelected
                };
            }

            return item;
        });
    }

    return (
        <>
            {data.map((val) =>
                <div key={val.id} className={isChild ? 'childCheckList' : ''}>
                    <input type="checkbox" name={val.label} id={val.id} checked={val?.isSelected || false} onChange={(e) => handleSelect(e.target.checked, val.id)} />
                    <label htmlFor={val.id}>{val.label}</label>
                    {val?.children && val?.children?.length > 0 && <NestedCheckList data={val.children} setData={setData} isChild={true} />}
                </div>
            )}
        </>
    )
}

export default NestedCheckList