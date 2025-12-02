import React from 'react';
// eslint-disable-line

import MenuItem from 'app/shared/layout/menus/menu-item'; // eslint-disable-line

const EntitiesMenu = () => {
  return (
    <>
      {/* prettier-ignore */}
      <MenuItem icon="asterisk" to="/medicines">
        Medicines
      </MenuItem>
      <MenuItem icon="asterisk" to="/medicine-batches">
        Medicine Batches
      </MenuItem>
      <MenuItem icon="asterisk" to="/customers">
        Customers
      </MenuItem>
      <MenuItem icon="asterisk" to="/suppliers">
        Suppliers
      </MenuItem>
      <MenuItem icon="asterisk" to="/purchases">
        Purchases
      </MenuItem>
      <MenuItem icon="asterisk" to="/purchase-items">
        Purchase Items
      </MenuItem>
      <MenuItem icon="asterisk" to="/sales">
        Sales
      </MenuItem>
      <MenuItem icon="asterisk" to="/sale-items">
        Sale Items
      </MenuItem>
      <MenuItem icon="asterisk" to="/prescriptions">
        Prescriptions
      </MenuItem>
      <MenuItem icon="asterisk" to="/payments">
        Payments
      </MenuItem>
      <MenuItem icon="asterisk" to="/supplier-payments">
        Supplier Payments
      </MenuItem>
      {/* jhipster-needle-add-entity-to-menu - JHipster will add entities to the menu here */}
    </>
  );
};

export default EntitiesMenu;
