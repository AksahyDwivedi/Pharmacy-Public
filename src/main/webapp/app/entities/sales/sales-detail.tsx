import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { TextFormat } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { APP_DATE_FORMAT } from 'app/config/constants';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './sales.reducer';

export const SalesDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const salesEntity = useAppSelector(state => state.sales.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="salesDetailsHeading">Sales</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{salesEntity.id}</dd>
          <dt>
            <span id="saleDate">Sale Date</span>
          </dt>
          <dd>{salesEntity.saleDate ? <TextFormat value={salesEntity.saleDate} type="date" format={APP_DATE_FORMAT} /> : null}</dd>
          <dt>
            <span id="invoiceNumber">Invoice Number</span>
          </dt>
          <dd>{salesEntity.invoiceNumber}</dd>
          <dt>
            <span id="totalAmount">Total Amount</span>
          </dt>
          <dd>{salesEntity.totalAmount}</dd>
          <dt>Customers</dt>
          <dd>{salesEntity.customers ? salesEntity.customers.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/sales" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/sales/${salesEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default SalesDetail;
