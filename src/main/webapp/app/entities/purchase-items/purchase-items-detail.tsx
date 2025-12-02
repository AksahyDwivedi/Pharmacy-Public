import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import {} from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './purchase-items.reducer';

export const PurchaseItemsDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const purchaseItemsEntity = useAppSelector(state => state.purchaseItems.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="purchaseItemsDetailsHeading">Purchase Items</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{purchaseItemsEntity.id}</dd>
          <dt>
            <span id="quantity">Quantity</span>
          </dt>
          <dd>{purchaseItemsEntity.quantity}</dd>
          <dt>
            <span id="price">Price</span>
          </dt>
          <dd>{purchaseItemsEntity.price}</dd>
          <dt>Purchases</dt>
          <dd>{purchaseItemsEntity.purchases ? purchaseItemsEntity.purchases.id : ''}</dd>
          <dt>Medicines</dt>
          <dd>{purchaseItemsEntity.medicines ? purchaseItemsEntity.medicines.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/purchase-items" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/purchase-items/${purchaseItemsEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default PurchaseItemsDetail;
