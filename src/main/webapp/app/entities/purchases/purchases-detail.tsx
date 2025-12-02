import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { TextFormat } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { APP_LOCAL_DATE_FORMAT } from 'app/config/constants';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './purchases.reducer';

export const PurchasesDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const purchasesEntity = useAppSelector(state => state.purchases.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="purchasesDetailsHeading">Purchases</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{purchasesEntity.id}</dd>
          <dt>
            <span id="purchaseDate">Purchase Date</span>
          </dt>
          <dd>
            {purchasesEntity.purchaseDate ? (
              <TextFormat value={purchasesEntity.purchaseDate} type="date" format={APP_LOCAL_DATE_FORMAT} />
            ) : null}
          </dd>
          <dt>
            <span id="invoiceNumber">Invoice Number</span>
          </dt>
          <dd>{purchasesEntity.invoiceNumber}</dd>
          <dt>
            <span id="totalAmount">Total Amount</span>
          </dt>
          <dd>{purchasesEntity.totalAmount}</dd>
          <dt>Suppliers</dt>
          <dd>{purchasesEntity.suppliers ? purchasesEntity.suppliers.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/purchases" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/purchases/${purchasesEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default PurchasesDetail;
