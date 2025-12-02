import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import {} from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './medicines.reducer';

export const MedicinesDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const medicinesEntity = useAppSelector(state => state.medicines.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="medicinesDetailsHeading">Medicines</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{medicinesEntity.id}</dd>
          <dt>
            <span id="name">Name</span>
          </dt>
          <dd>{medicinesEntity.name}</dd>
          <dt>
            <span id="manufacturer">Manufacturer</span>
          </dt>
          <dd>{medicinesEntity.manufacturer}</dd>
          <dt>
            <span id="category">Category</span>
          </dt>
          <dd>{medicinesEntity.category}</dd>
          <dt>
            <span id="price">Price</span>
          </dt>
          <dd>{medicinesEntity.price}</dd>
          <dt>
            <span id="stock">Stock</span>
          </dt>
          <dd>{medicinesEntity.stock}</dd>
        </dl>
        <Button tag={Link} to="/medicines" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/medicines/${medicinesEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default MedicinesDetail;
