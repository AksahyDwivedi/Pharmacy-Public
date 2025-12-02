import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { TextFormat } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { APP_DATE_FORMAT } from 'app/config/constants';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './supplier-payments.reducer';

export const SupplierPaymentsDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const supplierPaymentsEntity = useAppSelector(state => state.supplierPayments.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="supplierPaymentsDetailsHeading">Supplier Payments</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{supplierPaymentsEntity.id}</dd>
          <dt>
            <span id="paymentDate">Payment Date</span>
          </dt>
          <dd>
            {supplierPaymentsEntity.paymentDate ? (
              <TextFormat value={supplierPaymentsEntity.paymentDate} type="date" format={APP_DATE_FORMAT} />
            ) : null}
          </dd>
          <dt>
            <span id="paymentMethod">Payment Method</span>
          </dt>
          <dd>{supplierPaymentsEntity.paymentMethod}</dd>
          <dt>
            <span id="paymentStatus">Payment Status</span>
          </dt>
          <dd>{supplierPaymentsEntity.paymentStatus}</dd>
          <dt>
            <span id="amountPaid">Amount Paid</span>
          </dt>
          <dd>{supplierPaymentsEntity.amountPaid}</dd>
          <dt>Suppliers</dt>
          <dd>{supplierPaymentsEntity.suppliers ? supplierPaymentsEntity.suppliers.id : ''}</dd>
          <dt>Purchases</dt>
          <dd>{supplierPaymentsEntity.purchases ? supplierPaymentsEntity.purchases.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/supplier-payments" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/supplier-payments/${supplierPaymentsEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default SupplierPaymentsDetail;
