import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './suppliers.reducer';

export const SuppliersDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const suppliersEntity = useAppSelector(state => state.suppliers.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="suppliersDetailsHeading">Suppliers</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{suppliersEntity.id}</dd>
          <dt>
            <span id="name">Name</span>
          </dt>
          <dd>{suppliersEntity.name}</dd>
          <dt>
            <span id="contactPerson">Contact Person</span>
          </dt>
          <dd>{suppliersEntity.contactPerson}</dd>
          <dt>
            <span id="phone">Phone</span>
          </dt>
          <dd>{suppliersEntity.phone}</dd>
          <dt>
            <span id="email">Email</span>
          </dt>
          <dd>{suppliersEntity.email}</dd>
          <dt>
            <span id="address">Address</span>
          </dt>
          <dd>{suppliersEntity.address}</dd>
        </dl>
        <Button tag={Link} to="/suppliers" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/suppliers/${suppliersEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default SuppliersDetail;
