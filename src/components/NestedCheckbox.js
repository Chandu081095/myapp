import React, { useState, useEffect, useRef } from 'react';

const initialData = {
  fruits: ['Apple', 'Banana', 'Orange'],
  vegetables: ['Carrot', 'Broccoli', 'Potato']
};

function NestedCheckbox() {
  const [checkedItems, setCheckedItems] = useState({
    selectAll: false,
    fruits: {},
    vegetables: {}
  });

  const fruitsRef = useRef();
  const vegetablesRef = useRef();

  useEffect(() => {
    updateIndeterminate('fruits', fruitsRef);
    updateIndeterminate('vegetables', vegetablesRef);
  }, [checkedItems]);

  const updateIndeterminate = (category, ref) => {
    const items = initialData[category];
    const allChecked = items.every(item => checkedItems[category][item]);
    const noneChecked = items.every(item => !checkedItems[category][item]);
    ref.current.indeterminate = !allChecked && !noneChecked;
  };

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    const newState = {
      selectAll: checked,
      fruits: {},
      vegetables: {}
    };
    for (let category in initialData) {
      initialData[category].forEach(item => {
        newState[category][item] = checked;
      });
    }
    setCheckedItems(newState);
  };

  const handleParentChange = (category, checked) => {
    const updated = { ...checkedItems };
    updated[category] = {};
    initialData[category].forEach(item => {
      updated[category][item] = checked;
    });
    updated.selectAll = isAllSelected(updated);
    setCheckedItems(updated);
  };

  const handleChildChange = (category, item, checked) => {
    const updated = { ...checkedItems };
    updated[category][item] = checked;
    updated.selectAll = isAllSelected(updated);
    setCheckedItems(updated);
  };

  const isAllSelected = (state) => {
    return Object.keys(initialData).every(category =>
      initialData[category].every(item => state[category][item])
    );
  };

  return (
    <div className="checkbox-container">
      <label>
        <input
          type="checkbox"
          checked={checkedItems.selectAll}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      {Object.keys(initialData).map(category => (
        <div key={category}>
          <label>
            <input
              type="checkbox"
              ref={category === 'fruits' ? fruitsRef : vegetablesRef}
              checked={initialData[category].every(item => checkedItems[category][item])}
              onChange={(e) => handleParentChange(category, e.target.checked)}
            />
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </label>
          <div style={{ marginLeft: '1rem' }}>
            {initialData[category].map(item => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={checkedItems[category][item] || false}
                  onChange={(e) => handleChildChange(category, item, e.target.checked)}
                />
                {item}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default NestedCheckbox;
